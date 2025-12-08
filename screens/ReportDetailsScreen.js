import { useLayoutEffect } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";

import ScreenBackground from "../components/ui/ScreenBackground";
import IncomesSection from "../components/reports/IncomesSection";
import ExpensesSection from "../components/reports/ExpensesSection";
import AccountsSection from "../components/reports/AccountsSection";
import { Colors } from "../constants/style";
import { formatFirestoreDate } from "../utils/helper";

const ReportDetailsScreen = ({ route, navigation }) => {
  const { currReport, prevReport } = route.params;
  const accountsGrowth =
    currReport && prevReport
      ? currReport.totalAccounts - prevReport.totalAccounts
      : currReport.totalAccounts;

  useLayoutEffect(() => {
    if (currReport?.title) {
      navigation.setOptions({
        headerTitle: () => (
          <View style={{ flex: 1, padding: 0 }}>
            <Text
              style={{
                fontSize: 18,
                fontWeight: "700",
                textAlign: "right",
                writingDirection: "rtl",
                color: "#000"
              }}
            >
              {currReport.title}
            </Text>
          </View>
        ),
      });
    }
  }, [navigation, currReport]);

  return (
    <ScreenBackground>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.subtitle}>{currReport.month}</Text>
          <Text style={styles.subtitle}>
            {formatFirestoreDate(currReport.date)}
          </Text>
        </View>
        <AccountsSection
          currAccounts={currReport.accounts}
          prevAccounts={prevReport?.accounts || null}
          totalAccounts={currReport.totalAccounts}
          accountsGrowth={accountsGrowth}
        />
        <IncomesSection incomes={currReport.incomes} />
        <ExpensesSection expenses={currReport.expenses} />
      </ScrollView>
    </ScreenBackground>
  );
};

export default ReportDetailsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    justifyContent: "flex-start",
    padding: 16,
    gap: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  subtitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.primary800,
    marginBottom: 16,
    textAlign: "center",
  },
});
