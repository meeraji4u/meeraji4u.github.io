# EastCoast HRMS — Healthcare Workforce, Biometric Attendance & Statutory Payroll Suite

> **Case Study README** · Architected & engineered in-house for **East Coast Hospitals Ltd** (Puducherry, India) by **Balaji** (IT Manager & Enterprise Systems Builder).

EastCoast HRMS replaces fragmented spreadsheets and legacy exports with a unified, role-governed web platform and mobile companion covering **2,464+ staff**, **41 departments**, **61+ hospital shift patterns**, real-time **eSSL biometric punch sync**, and **Indian statutory payroll**.

---

## Key Modules Built

### 1. Biometric Attendance & Night-Shift Engine
- Real-time punch ingestion from on-premise **eSSL MS SQL Server** via `pyodbc`.
- Midnight-crossing night-shift punch pairing, single-punch missing-out detection, and live grace/late debit tracking across custom **26th–25th hospital cycles**.
- **Management-Level, Role & Shift Policy Exclusions:** Configurable hierarchy exemptions (`Management`, `IT Admin`, `HR Admin`, `HOD`, Flexible Shifts, and individual staff) that keep full raw `IN`/`OUT` logs while waiving punitive late marks, payroll late deductions, single-punch Half-Day downgrades, and mandatory 25th-cutoff roster locks.

### 2. 26th–25th Duty Roster & Shift Governance
- Interactive cross-tab roster grid with 1-key shift shortcuts, batch **Shift Override**, OT eligibility toggles, and late submission approval workflows after the 25th cycle cutoff.
- Integrated **Management Policy** modal directly inside Duty Roster accessible to both **IT Admin** and **HR Admin**.

### 3. Indian Statutory Payroll, Tax & Governance
- Configurable salary split (`60% Basic / 20% HRA / 20% Other Allowance`), nearest-rupee **EPF (12%)**, Gross-based **ESIC (0.75% / 3.25%)**, **TDS**, and explicit **HR-confirmed Professional Tax (PT)** (`Slab / Flat / Clear`) — ensuring zero unconfirmed PT deductions.
- Export-ready **EPFO ECR (`.txt`)**, **ESIC CSV**, **Bank Transfer Advice**, **Live IT Declaration / Proof of Investment (POI) / IT Statement**, and **YTD Reports**.
- **Two-Stage Salary Final Report Sign-Off:** HR submits monthly payroll to an assigned Management approver; signing and final PDF download remain strictly locked (`403`) until Management issues an authentication code.

### 4. KYC Verification & Enterprise Workflows
- **Bank Account + Name Auto-Verify:** Validates account numbers (`9–18` digits), queries live RBI/NPCI IFSC metadata, scores Passbook Account Holder Name similarity (`0–100%`), and integrates optional Penny-Drop gateways (`Cashfree` / `RazorpayX` / `Surepass`).
- **UIDAI Verhoeff Aadhaar Checksum Validation** (optional statutory verification).
- **HOD-to-HR Recruitment Requisitions**, **Moderated SLA-Tracked Helpdesk** with Dashboard alerts, and **Official HR Letters & Document Vault** with PDF generation.
- **Strict IT-Admin RBAC:** Granular Permission Matrix, Role Delegations, multi-department HOD scoping, and full Audit Logs.

---

## Architecture Overview

```mermaid
flowchart LR
  Web["React Web SPA (Nginx :8091)"] --> API["FastAPI Backend (:8000)"]
  Mobile["Expo React Native App (Android/iOS)"] --> API
  API --> PG["PostgreSQL 16 (HRMS Master, Payroll, Policies, Audit)"]
  API --> Redis["Redis 7 (Sessions & Rate Limits)"]
  API --> ESSL["eSSL Biometric MS SQL Server (pyodbc)"]
```

---

## Interface Previews

| HR Operations Dashboard | Duty Roster & Management Policy |
| :---: | :---: |
| ![Dashboard](../assets/hrms-dashboard.png) | ![Duty Roster](../assets/hrms-duty-roster.png) |

| Biometric Attendance & Policy Exempt | Management Policy Engine |
| :---: | :---: |
| ![Attendance](../assets/hrms-attendance-exempt.png) | ![Policy Exclusions](../assets/hrms-policy-exclusions.png) |

| Payroll Formula Settings | IT-Admin Role Mapping |
| :---: | :---: |
| ![Payroll Formula](../assets/hrms-payroll-formula.png) | ![Role Mapping](../assets/hrms-role-mapping.png) |

---

## Companion Mobile App (`eastcoast-hrms-mobile`)
- Built with **React Native `0.86`**, **Expo SDK `57`**, **React `19.2`**, **Zustand**, and **Axios**.
- Includes **Expo Local Authentication** (fingerprint/face biometric unlock), **Expo Secure Store** JWT persistence, and **Expo Speech** voice assistance.

---

## Deployment Stack
- Containerized via **Docker Compose** (`postgres:16-alpine`, `redis:7-alpine`, Python `backend`, Nginx `frontend`) with `Jenkinsfile` CI automation.
- Local setup template uses `.env.example` environment variables (database credentials, eSSL connector strings, and gateway keys are never committed).
