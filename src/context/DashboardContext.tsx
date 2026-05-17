"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from "react";
import {
  type DashboardMetrics,
  type ExchangeItem,
  type ItemType,
  type ListingType,
  defaultMetrics,
  catalogItems,
  calculateImpactScore,
  checkHighPrice,
} from "@/lib/mockData";

// ===== Types =====

export interface LiveActivity {
  id: string;
  message: string;
  timestamp: string;
}

/** A request from a student to acquire a free item, with their reason */
export interface AcquisitionRequest {
  id: string;
  itemId: string;
  itemTitle: string;
  requestorId: string;
  requestorName: string;
  reason: string;
  date: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
}

interface AddExchangeParams {
  title: string;
  category: ItemType;
  condition: number;
  department: string;
  listingType: ListingType;
  price: number;
  description: string;
  donorId: string;
  donorName: string;
}

interface DashboardState {
  metrics: DashboardMetrics;
  exchanges: ExchangeItem[];
  activities: LiveActivity[];
  acquisitionRequests: AcquisitionRequest[];
  addExchange: (params: AddExchangeParams) => void;
  removeExchange: (id: string) => void;
  approveItem: (id: string) => void;
  rejectItem: (id: string) => void;
  submitAcquisitionRequest: (itemId: string, itemTitle: string, requestorId: string, requestorName: string, reason: string) => void;
  approveAcquisition: (requestId: string) => void;
  rejectAcquisition: (requestId: string) => void;
  getMetrics: () => DashboardMetrics;
}

// ===== Initial data (hoisted outside component to prevent re-creation) =====

const INITIAL_EXCHANGES: ExchangeItem[] = catalogItems
  .filter((i) => i.status === "AVAILABLE" || i.status === "EXCHANGED" || i.status === "PENDING")
  .slice(0, 15);

const STORAGE_KEY = "recycle-dashboard-v5";

// ===== Context =====

const DashboardContext = createContext<DashboardState | undefined>(undefined);

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const [metrics, setMetrics] = useState<DashboardMetrics>(defaultMetrics);
  const [exchanges, setExchanges] = useState<ExchangeItem[]>(INITIAL_EXCHANGES);
  const [activities, setActivities] = useState<LiveActivity[]>([]);
  const [acquisitionRequests, setAcquisitionRequests] = useState<AcquisitionRequest[]>([]);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.metrics) setMetrics(parsed.metrics);
        if (parsed.exchanges) setExchanges(parsed.exchanges);
        if (parsed.activities) setActivities(parsed.activities);
        if (parsed.acquisitionRequests) setAcquisitionRequests(parsed.acquisitionRequests);
      }
    } catch {
      // fallback to defaults silently
    }
  }, []);

  // Persist to localStorage whenever state changes
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ metrics, exchanges, activities, acquisitionRequests })
      );
    } catch {
      // storage full or unavailable
    }
  }, [metrics, exchanges, activities, acquisitionRequests]);

  // Stable ref for addActivity — prevents stale closures inside useCallback
  const addActivityRef = useRef((message: string) => {
    setActivities((prev) =>
      [
        { id: `act-${Date.now()}`, message, timestamp: new Date().toISOString() },
        ...prev,
      ].slice(0, 10)
    );
  });

  // ===== Impact Score Rule =====
  // Sell listing: seller gets 0 pts (monetary reward instead), buyer gets full score
  // Free donation: donor gets full score
  const addExchange = useCallback((params: AddExchangeParams) => {
    const { title, category, condition, department, listingType, price, description, donorId, donorName } = params;

    // Seller impact: 0 for sell, full for free
    const donorScore = listingType === "sell"
      ? 0
      : calculateImpactScore(category, condition, "donor");

    const hasHighPrice = listingType === "sell" && price > 0 && checkHighPrice(category, price);

    const newItem: ExchangeItem = {
      id: `RC-${String(Date.now()).slice(-5)}`,
      title,
      category,
      condition: condition as 1 | 2 | 3 | 4 | 5,
      status: "PENDING",
      department: department as ExchangeItem["department"],
      donor: donorName,
      donorId,
      date: new Date().toISOString().split("T")[0],
      impactScore: donorScore,
      listingType,
      price: listingType === "sell" ? price : undefined,
      highPriceWarning: hasHighPrice,
      description,
    };

    setExchanges((prev) => [newItem, ...prev]);
    addActivityRef.current(
      listingType === "free"
        ? `${donorName} donated: ${title} — pending MSSC verification.`
        : `${donorName} listed for sale: ${title} (₹${price}).`
    );
  }, []);

  const removeExchange = useCallback((id: string) => {
    setExchanges((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const approveItem = useCallback((id: string) => {
    setExchanges((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          addActivityRef.current(`✅ ${item.title} verified by MSSC — now available!`);
          return { ...item, status: "AVAILABLE" as const, highPriceWarning: false };
        }
        return item;
      })
    );
    setMetrics((prev) => ({
      ...prev,
      totalItemsExchanged: prev.totalItemsExchanged + 1,
      activeListings: prev.activeListings + 1,
      sdg12Progress: prev.sdg12Progress + 1,
    }));
  }, []);

  const rejectItem = useCallback((id: string) => {
    setExchanges((prev) => prev.filter((item) => item.id !== id));
  }, []);

  // ===== Acquisition request flow =====
  const submitAcquisitionRequest = useCallback(
    (itemId: string, itemTitle: string, requestorId: string, requestorName: string, reason: string) => {
      const req: AcquisitionRequest = {
        id: `REQ-${Date.now()}`,
        itemId,
        itemTitle,
        requestorId,
        requestorName,
        reason,
        date: new Date().toISOString().split("T")[0],
        status: "PENDING",
      };
      setAcquisitionRequests((prev) => [req, ...prev]);
      addActivityRef.current(`${requestorName} requested: ${itemTitle}`);
    },
    []
  );

  const approveAcquisition = useCallback((requestId: string) => {
    setAcquisitionRequests((prev) =>
      prev.map((r) => (r.id === requestId ? { ...r, status: "APPROVED" as const } : r))
    );
    // Buyer gets the full recipient impact score when acquisition is approved
    setMetrics((prev) => ({
      ...prev,
      sdg4Beneficiaries: prev.sdg4Beneficiaries + 1,
    }));
  }, []);

  const rejectAcquisition = useCallback((requestId: string) => {
    setAcquisitionRequests((prev) =>
      prev.map((r) => (r.id === requestId ? { ...r, status: "REJECTED" as const } : r))
    );
  }, []);

  const getMetrics = useCallback(() => metrics, [metrics]);

  return (
    <DashboardContext.Provider
      value={{
        metrics,
        exchanges,
        activities,
        acquisitionRequests,
        addExchange,
        removeExchange,
        approveItem,
        rejectItem,
        submitAcquisitionRequest,
        approveAcquisition,
        rejectAcquisition,
        getMetrics,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error("useDashboard must be used within a DashboardProvider");
  }
  return context;
}
