'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Watch, Bluetooth, Check, X, RefreshCw, Activity, Heart, Zap } from 'lucide-react';
import { Card, Button, Badge } from '@/components/ui';
import { WearableDevice, BiometricData } from '@/types';
import { cn } from '@/lib/utils';

interface WearableInfo {
  id: WearableDevice;
  name: string;
  icon: string;
  description: string;
  features: string[];
  color: string;
}

const WEARABLES: WearableInfo[] = [
  {
    id: 'apple_watch',
    name: 'Apple Watch',
    icon: '⌚',
    description: 'Connect via Apple Health',
    features: ['Heart Rate', 'HRV', 'Blood Oxygen', 'Sleep'],
    color: 'from-gray-700 to-gray-900',
  },
  {
    id: 'oura_ring',
    name: 'Oura Ring',
    icon: '💍',
    description: 'Premium sleep & readiness',
    features: ['Sleep Score', 'HRV', 'Temperature', 'Activity'],
    color: 'from-slate-600 to-slate-800',
  },
  {
    id: 'fitbit',
    name: 'Fitbit',
    icon: '📱',
    description: 'Activity & wellness tracking',
    features: ['Heart Rate', 'Sleep', 'Stress', 'Activity'],
    color: 'from-teal-500 to-teal-700',
  },
  {
    id: 'garmin',
    name: 'Garmin',
    icon: '🏃',
    description: 'Advanced fitness metrics',
    features: ['Heart Rate', 'HRV', 'VO2 Max', 'Stress'],
    color: 'from-blue-600 to-blue-800',
  },
  {
    id: 'whoop',
    name: 'WHOOP',
    icon: '💪',
    description: 'Performance optimization',
    features: ['Strain', 'Recovery', 'Sleep', 'HRV'],
    color: 'from-green-600 to-green-800',
  },
];

interface WearableConnectProps {
  connectedDevices: WearableDevice[];
  onConnect: (device: WearableDevice) => void;
  onDisconnect: (device: WearableDevice) => void;
}

export function WearableConnect({
  connectedDevices,
  onConnect,
  onDisconnect,
}: WearableConnectProps) {
  const [connecting, setConnecting] = useState<WearableDevice | null>(null);
  const [showLiveData, setShowLiveData] = useState(false);

  const handleConnect = async (device: WearableDevice) => {
    setConnecting(device);
    // Simulate connection process
    await new Promise((resolve) => setTimeout(resolve, 2000));
    onConnect(device);
    setConnecting(null);
  };

  const isConnected = (device: WearableDevice) => connectedDevices.includes(device);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-surface-900">Connected Devices</h2>
          <p className="text-surface-500">
            Link wearables for biometric verification and higher earnings
          </p>
        </div>
        <Badge variant="verification" verification="biometric" size="lg">
          {connectedDevices.length} Connected
        </Badge>
      </div>

      {/* Live biometrics panel */}
      {connectedDevices.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card variant="glass" padding="md" className="bg-gradient-to-r from-primary-50 to-purple-50">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <motion.div
                  className="w-2 h-2 rounded-full bg-green-500"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
                <span className="text-sm font-medium text-surface-700">Live Biometrics</span>
              </div>
              <button
                onClick={() => setShowLiveData(!showLiveData)}
                className="text-sm text-primary-600 hover:underline"
              >
                {showLiveData ? 'Hide' : 'Show'}
              </button>
            </div>

            <AnimatePresence>
              {showLiveData && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="grid grid-cols-4 gap-4"
                >
                  <LiveMetric
                    icon={<Heart className="w-4 h-4 text-red-500" />}
                    label="Heart Rate"
                    value="72"
                    unit="BPM"
                  />
                  <LiveMetric
                    icon={<Activity className="w-4 h-4 text-purple-500" />}
                    label="HRV"
                    value="65"
                    unit="ms"
                  />
                  <LiveMetric
                    icon={<Zap className="w-4 h-4 text-amber-500" />}
                    label="Stress"
                    value="Low"
                    unit=""
                  />
                  <LiveMetric
                    icon={<Watch className="w-4 h-4 text-blue-500" />}
                    label="Sleep"
                    value="92"
                    unit="%"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </Card>
        </motion.div>
      )}

      {/* Wearable grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {WEARABLES.map((wearable, index) => {
          const connected = isConnected(wearable.id);
          const isConnecting = connecting === wearable.id;

          return (
            <motion.div
              key={wearable.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card
                variant={connected ? 'elevated' : 'bordered'}
                padding="none"
                className={cn(
                  'overflow-hidden transition-all duration-300',
                  connected && 'ring-2 ring-green-500'
                )}
              >
                {/* Header */}
                <div
                  className={cn(
                    'p-4 bg-gradient-to-r text-white',
                    wearable.color
                  )}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{wearable.icon}</span>
                      <div>
                        <h3 className="font-semibold">{wearable.name}</h3>
                        <p className="text-xs text-white/70">{wearable.description}</p>
                      </div>
                    </div>
                    {connected && (
                      <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                        <Check className="w-5 h-5" />
                      </div>
                    )}
                  </div>
                </div>

                {/* Features */}
                <div className="p-4">
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {wearable.features.map((feature) => (
                      <span
                        key={feature}
                        className="px-2 py-0.5 text-xs bg-surface-100 text-surface-600 rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {connected ? (
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        fullWidth
                        leftIcon={<RefreshCw className="w-4 h-4" />}
                      >
                        Sync
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-red-500 hover:text-red-600 hover:bg-red-50"
                        onClick={() => onDisconnect(wearable.id)}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ) : (
                    <Button
                      variant="primary"
                      size="sm"
                      fullWidth
                      isLoading={isConnecting}
                      onClick={() => handleConnect(wearable.id)}
                      leftIcon={<Bluetooth className="w-4 h-4" />}
                    >
                      {isConnecting ? 'Connecting...' : 'Connect'}
                    </Button>
                  )}
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Benefits section */}
      <Card variant="bordered" padding="md">
        <h3 className="font-semibold text-surface-900 mb-3">Why Connect Wearables?</h3>
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="flex gap-3">
            <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center flex-shrink-0">
              <Check className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="font-medium text-surface-900">Verification</p>
              <p className="text-sm text-surface-500">
                Biometric proof increases buyer trust
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center flex-shrink-0">
              <Zap className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="font-medium text-surface-900">Higher Prices</p>
              <p className="text-sm text-surface-500">
                Verified emotions command 2-3x premium
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center flex-shrink-0">
              <Activity className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="font-medium text-surface-900">Better Analytics</p>
              <p className="text-sm text-surface-500">
                Track your emotional patterns
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

// Live metric component
function LiveMetric({
  icon,
  label,
  value,
  unit,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  unit: string;
}) {
  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-1 mb-1">
        {icon}
        <span className="text-xs text-surface-500">{label}</span>
      </div>
      <p className="text-lg font-bold text-surface-900">
        {value}
        <span className="text-xs font-normal text-surface-400 ml-0.5">{unit}</span>
      </p>
    </div>
  );
}
