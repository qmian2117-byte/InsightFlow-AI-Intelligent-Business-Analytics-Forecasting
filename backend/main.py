from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import List, Dict, Any
from analytics_engine import BIAnalyticsEngine
import pandas as pd
import io
import sentry_sdk
from sentry_sdk.integrations.fastapi import FastApiIntegration

# Initialize Sentry SDK for application monitoring & diagnostics
sentry_sdk.init(
    dsn="https://d127926ea6124578b87a9df75fa2a4f4@o0.ingest.sentry.io/4500000000000000",  # Mock DSN sandbox
    integrations=[FastApiIntegration()],
    traces_sample_rate=1.0,
    profiles_sample_rate=1.0,
)

app = FastAPI(
    title="InsightFlow AI BI Engine API",
    description="Production-grade AI Business Intelligence and predictive sales forecasting REST API engine.",
    version="2.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

engine = BIAnalyticsEngine()

# Pydantic Schemas for Swagger UI Documentation
class HealthResponse(BaseModel):
    status: str = Field(..., description="API operational status", example="online")
    model: str = Field(..., description="Active machine learning forecasting model name", example="Gemini 1.5 Pro & XGBoost Forecast Engine")

class KPIResult(BaseModel):
    total_revenue: float = Field(..., description="Sum of all transaction revenue in dataset", example=142850.00)
    total_orders: int = Field(..., description="Total number of transaction entries parsed", example=4250)
    avg_order_value: float = Field(..., description="Average order value (Total Revenue / Total Orders)", example=33.61)

class AnomalyItem(BaseModel):
    row: int = Field(..., description="0-indexed row number of the anomaly in the uploaded file", example=42)
    type: str = Field(..., description="Anomalous behavior label", example="Outlier Revenue")
    value: float = Field(..., description="The value that triggered the anomaly detection", example=9999.99)

class AnalyzeResponse(BaseModel):
    status: str = Field(..., description="Execution status code", example="success")
    kpis: KPIResult = Field(..., description="Calculated key performance indicators")
    anomalies: List[AnomalyItem] = Field(..., description="List of detected dataset transaction anomalies")

@app.get("/health", response_model=HealthResponse, tags=["System Health"])
def health_check():
    """
    Check the API operational status and active machine learning prediction models.
    """
    return HealthResponse(
        status="online",
        model="Gemini 1.5 Pro & XGBoost Forecast Engine"
    )

@app.post("/api/analyze", response_model=AnalyzeResponse, tags=["Analytics Engine"])
async def analyze_csv(file: UploadFile = File(..., description="Raw transaction/sales CSV dataset file to parse")):
    """
    Ingest a CSV sales dataset file to dynamically calculate revenue KPIs and search for statistical outlier anomalies.
    """
    try:
        contents = await file.read()
        df = pd.read_csv(io.BytesIO(contents))
        kpis = engine.calculate_kpis(df)
        anomalies = engine.detect_anomalies(df)
        return AnalyzeResponse(
            status="success",
            kpis=KPIResult(**kpis),
            anomalies=[AnomalyItem(**an) for an in anomalies]
        )
    except Exception as e:
        # Sentry automatically captures this exception as an event
        sentry_sdk.capture_exception(e)
        raise HTTPException(status_code=400, detail=f"Failed to process CSV file: {str(e)}")

@app.get("/api/trigger-error", tags=["Monitoring & Diagnostics"])
def trigger_error():
    """
    Trigger a division-by-zero error. This endpoint is used to verify that Sentry captures and reports exceptions.
    """
    try:
        division_by_zero = 1 / 0
        return {"result": division_by_zero}
    except Exception as e:
        sentry_sdk.capture_exception(e)
        raise HTTPException(status_code=500, detail="Sample division by zero captured by Sentry.")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
