// reportService.js
import { collection, addDoc, Timestamp } from "firebase/firestore";
import Report from "../models/Report";
import { db, auth } from "./firebaseConfig";


/**
 * Save a new report for the logged-in user
 * @param {Report} report - instance of Report class
 */
export async function addReport(report) {
  const user = auth.currentUser;
  if (!user) throw new Error("User not authenticated");
  const reportsRef = collection(db, "users", user.uid, "reports");
  await addDoc(reportsRef, {
    date: report.date,
    title: report.title,
    month: report.month,
    incomes: report.incomes,
    expenses: report.expenses,
    accounts: report.accounts,
    createdAt: Timestamp.now(),
  });
}
