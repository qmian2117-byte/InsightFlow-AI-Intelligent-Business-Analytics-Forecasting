import pandas as pd
import numpy as np

class BIAnalyticsEngine:
    def __init__(self):
        pass

    def calculate_kpis(self, df: pd.DataFrame):
        total_revenue = df['revenue'].sum() if 'revenue' in df.columns else 0
        total_orders = len(df)
        avg_order_value = total_revenue / total_orders if total_orders > 0 else 0
        return {
            "total_revenue": round(total_revenue, 2),
            "total_orders": total_orders,
            "avg_order_value": round(avg_order_value, 2)
        }

    def detect_anomalies(self, df: pd.DataFrame):
        anomalies = []
        if 'revenue' in df.columns:
            mean = df['revenue'].mean()
            std = df['revenue'].std()
            outliers = df[df['revenue'] > (mean + 3 * std)]
            for idx, row in outliers.iterrows():
                anomalies.append({
                    "row": idx,
                    "type": "Outlier Revenue",
                    "value": row['revenue']
                })
        return anomalies
