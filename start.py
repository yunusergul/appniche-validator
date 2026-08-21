#!/usr/bin/env python3
"""
AppNiche Validator Launcher
Apple Search Ads & App Store Market Intelligence Engine
"""
import sys
import os
import subprocess
import webbrowser
import time

def main():
    print("=" * 65)
    print("🚀 AppNiche Validator - Apple Search Ads & App Store Intelligence")
    print("=" * 65)
    
    base_dir = os.path.dirname(os.path.abspath(__file__))
    venv_python = os.path.join(base_dir, "venv", "bin", "python")
    
    if not os.path.exists(venv_python):
        print("⚠️ Virtual environment not found. Using system python3...")
        venv_python = "python3"
        
    print("\n👉 Starting FastAPI server on http://localhost:8000 ...")
    print("👉 API Documentation: http://localhost:8000/docs")
    print("👉 Web UI: http://localhost:8000\n")
    
    cmd = [venv_python, "-m", "uvicorn", "backend.app.main:app", "--host", "0.0.0.0", "--port", "8000", "--reload"]
    try:
        subprocess.run(cmd, cwd=base_dir)
    except KeyboardInterrupt:
        print("\n🛑 Shutting down AppNiche Validator. Goodbye!")

if __name__ == "__main__":
    main()
