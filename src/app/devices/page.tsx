'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { WearableConnect } from '@/components/wearable';
import { useStore } from '@/store/useStore';
import { WearableDevice } from '@/types';

export default function DevicesPage() {
  const { user } = useStore();
  const [connectedDevices, setConnectedDevices] = useState<WearableDevice[]>(
    user?.connectedDevices || []
  );

  const handleConnect = (device: WearableDevice) => {
    setConnectedDevices((prev) => [...prev, device]);
  };

  const handleDisconnect = (device: WearableDevice) => {
    setConnectedDevices((prev) => prev.filter((d) => d !== device));
  };

  return (
    <div className="min-h-screen bg-surface-50 py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-2xl font-bold text-surface-900 mb-2">
            Wearable Devices
          </h1>
          <p className="text-surface-500">
            Connect your wearables for biometric verification and enhanced emotion tracking
          </p>
        </motion.div>

        <WearableConnect
          connectedDevices={connectedDevices}
          onConnect={handleConnect}
          onDisconnect={handleDisconnect}
        />
      </div>
    </div>
  );
}
