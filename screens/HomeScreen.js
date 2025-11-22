import React from "react";
import { View, Text, StyleSheet } from "react-native";

import LastReport from "../components/reports/LastReport";
import LoadingOverlay from "../components/ui/LandingOverlay";
import ScreenBackground from "../components/ui/ScreenBackground";
import { Colors } from "../constants/style";
import { useReports } from "../store/report-context";
import Button from "../components/ui/Button";

const HomeScreen = ({ navigation }) => {
  const { reports, loading } = useReports();
  const current = reports && reports.length > 0 ? reports[0] : null;
  const previous = reports && reports.length > 1 ? reports[1] : null;

  if (loading) {
    return <LoadingOverlay message='טוען דו"ח האחרון...' />;
  }

  // return (
  //   <View style={styles.container}>
  //     <Button onPress={() => navigation.navigate("AddJsonReport")}>Add JSON Report</Button>
  //   </View>
  // );

  return (
    <ScreenBackground>
      <View style={styles.container}>
        {current ? (
          <LastReport currReport={current} prevReport={previous} />
        ) : (
          <Text style={styles.noReportText}>אין דו\"חות מוכנים עדיין</Text>
        )}
      </View>
    </ScreenBackground>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  noReportText: {
    fontSize: 16,
    color: Colors.primary800,
    textAlign: "center",
    marginTop: 40,
  },
});
