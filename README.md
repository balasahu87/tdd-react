# tdd-react

# React + Flask String Calculator

This project demonstrates the **String Calculator TDD Kata** with:
- Backend: Flask (`app.py`)
- Frontend: React (`src/App.js`)
- Tests: pytest (backend) + Jest/RTL (frontend)

---

## Setup

### 1. Backend (Flask)
```bash
cd tdd-python
source .venv/bin/activate
pip install flask pytest pytest-flask
python app.py

------


PASS  src/App.test.js
  ✓ renders input form (16 ms)
  ✓ displays result when API returns success (17 ms)
  ✓ displays error when API returns error (8 ms)

Test Suites: 1 passed, 1 total
Tests:       3 passed, 3 total
Snapshots:   0 total
Time:        0.764 s
Ran all test suites related to changed files.
