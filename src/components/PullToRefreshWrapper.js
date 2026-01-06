import React, { useState, useCallback } from 'react';
import { ScrollView, RefreshControl, StyleSheet } from 'react-native';

const PullToRefreshWrapper = ({ children, onRefresh }) => {
    const [refreshing, setRefreshing] = useState(false);

    const handleRefresh = useCallback(() => {
        setRefreshing(true);

        // Execute the onRefresh function passed as a prop
        onRefresh().finally(() => {
            setRefreshing(false);
        });
    }, [onRefresh]);

    return (
        <ScrollView
            contentContainerStyle={styles.container}
            refreshControl={
                <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
            }
        >
            {children}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
    },
});

export default PullToRefreshWrapper;
