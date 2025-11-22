import React from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
} from "react-native";

import ReportCard from "../components/reports/ReportCard";
import ScreenBackground from "../components/ui/ScreenBackground";
import { Colors } from "../constants/style";
import { useReports } from "../store/report-context";

const HistoryReportsScreen = () => {
  const { reports, loading } = useReports();

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>טוען דו"חות...</Text>
      </View>
    );
  }

  if (reports.length === 0) {
    return (
      <View style={styles.centered}>
        <Text style={styles.emptyText}>אין דו"חות מוכנים עדיין.</Text>
      </View>
    );
  }

  return (
    <ScreenBackground>
      <View style={styles.container}>
        <FlatList
          data={reports}
          keyExtractor={(item, index) => item.id || index.toString()}
          renderItem={({ item, index }) => (
            <ReportCard
              currReport={item}
              prevReport={reports[index + 1] || null}
            />
          )}
          contentContainerStyle={{ padding: 16 }}
        />
      </View>
    </ScreenBackground>
  );
};

export default HistoryReportsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  loadingText: {
    marginTop: 10,
    color: Colors.primary800,
  },
  emptyText: {
    color: Colors.primary800,
    fontSize: 16,
  },
});
