export interface FlameNotification {
  id: string;
  title: string;
  body: string;
  severity: "info" | "warning" | "critical";
  createdAt: string;
  unread: boolean;
}

export interface FlameUsageSeries {
  daily: number[];
  weekly: number[];
  monthly: number[];
  prediction: number[];
  battery: number[];
  weight: number[];
}

export interface FlameLiveSnapshot {
  lpgPercentage: number;
  cylinderWeightKg: number;
  remainingGasKg: number;
  remainingDays: number;
  aiPrediction: string;
  cylinderHealth: string;
  batteryPercentage: number;
  batteryHealth: string;
  bluetooth: boolean;
  wifi: boolean;
  deviceOnline: boolean;
  gasLeak: boolean;
  signalStrength: number;
  firmwareVersion: string;
  temperature: number;
  humidity: number;
  kitchenTemperature: number;
  kitchenHumidity: number;
  smokeDetection: boolean;
  fireDetection: boolean;
  exhaustMode: string;
  predictionConfidence: number;
  kitchenHealthScore: number;
  averageDailyUsageKg: number;
  monthlyUsageKg: number;
  abnormalConsumption: boolean;
  possibleLeakage: boolean;
  lastUpdated: string;
  usage: FlameUsageSeries;
  notifications: FlameNotification[];
}
