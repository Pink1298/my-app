import { Button } from '@/components/ui/Button';
import { ScreenWrapper } from '@/components/ui/ScreenWrapper';
import { Ionicons } from '@expo/vector-icons';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function QRScanScreen() {
    const router = useRouter();
    const [permission, requestPermission] = useCameraPermissions();
    const [scanned, setScanned] = useState(false);

    if (!permission) {
        // Camera permissions are still loading.
        return <ScreenWrapper />;
    }

    if (!permission.granted) {
        // Camera permissions are not granted yet.
        return (
            <ScreenWrapper className="justify-center items-center p-6">
                <Text className="text-center mb-4 text-gray-900 dark:text-white">We need your permission to show the camera</Text>
                <Button onPress={requestPermission} title="Grant Permission" />
            </ScreenWrapper>
        );
    }

    const handleBarCodeScanned = ({ type, data }: { type: string; data: string }) => {
        setScanned(true);
        // In a real app, you would look up the asset ID from the data
        // For now, we simulate a scan found
        alert(`Bar code with type ${type} and data ${data} has been scanned!`);

        // Simulate navigation to detail
        // router.replace(`/assets/1`);
    };

    return (
        <View style={styles.container}>
            {/* Custom Header for Camera Overlay */}
            <View className="absolute top-10 left-4 z-10">
                <TouchableOpacity onPress={() => router.back()} className="w-10 h-10 rounded-full bg-black/50 items-center justify-center">
                    <Ionicons name="close" size={24} color="white" />
                </TouchableOpacity>
            </View>

            <CameraView
                style={styles.camera}
                facing="back"
                onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
                barcodeScannerSettings={{
                    barcodeTypes: ["qr"],
                }}
            >
                <View style={styles.overlay}>
                    <View style={styles.scanFrame} />
                    <Text className="text-white mt-4 font-medium bg-black/50 px-3 py-1 rounded-full overflow-hidden">
                        Align QR Code within frame to scan
                    </Text>
                </View>
            </CameraView>

            {scanned && (
                <View className="absolute bottom-10 left-0 right-0 items-center">
                    <Button title={'Tap to Scan Again'} onPress={() => setScanned(false)} className="w-48" />
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        backgroundColor: 'black',
    },
    camera: {
        flex: 1,
    },
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        itemsCenter: 'center',
        alignItems: 'center',
    },
    scanFrame: {
        width: 250,
        height: 250,
        borderColor: 'white',
        borderWidth: 2,
        borderRadius: 20,
        backgroundColor: 'transparent',
    }
});
