#!/usr/bin/env python3
"""
Script to start the ForkCast chatbot Flask server
"""

import os
import sys
import subprocess
from pathlib import Path

def main():
    # Get the project root directory
    project_root = Path(__file__).parent.parent
    chatbot_dir = project_root / "chatbot-data" / "fork cast chat bot" / "backend"
    
    if not chatbot_dir.exists():
        print(f"Error: Chatbot backend directory not found at {chatbot_dir}")
        sys.exit(1)
    
    # Change to the chatbot directory
    os.chdir(chatbot_dir)
    
    # Check if virtual environment exists
    venv_path = chatbot_dir / ".venv"
    if not venv_path.exists():
        print("Creating virtual environment...")
        subprocess.run([sys.executable, "-m", "venv", ".venv"], check=True)
    
    # Determine the Python executable for the virtual environment
    if os.name == "nt":  # Windows
        python_exe = venv_path / "Scripts" / "python.exe"
    else:  # Unix/Linux/Mac
        python_exe = venv_path / "bin" / "python"
    
    # Install requirements
    print("Installing requirements...")
    subprocess.run([str(python_exe), "-m", "pip", "install", "-r", "requirements.txt"], check=True)
    
    # Start the Flask server
    print("Starting Flask chatbot server...")
    print("Server will be available at: http://localhost:5000")
    print("Press Ctrl+C to stop the server")
    
    try:
        subprocess.run([str(python_exe), "app.py"], check=True)
    except KeyboardInterrupt:
        print("\nServer stopped by user")
    except subprocess.CalledProcessError as e:
        print(f"Error starting server: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main()

