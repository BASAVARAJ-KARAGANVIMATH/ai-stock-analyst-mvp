#!/usr/bin/env python3
"""
Setup script for AI Stock Analyst MVP
This script helps set up the development environment and install dependencies
"""

import os
import sys
import subprocess
import shutil
from pathlib import Path

def run_command(command, cwd=None, shell=True):
    """Run a command and return the result"""
    try:
        result = subprocess.run(command, shell=shell, cwd=cwd, capture_output=True, text=True)
        if result.returncode != 0:
            print(f"Error running command: {command}")
            print(f"Error output: {result.stderr}")
            return False
        return True
    except Exception as e:
        print(f"Exception running command {command}: {e}")
        return False

def check_python_version():
    """Check if Python version is compatible"""
    if sys.version_info < (3, 10):
        print("Error: Python 3.10 or higher is required")
        print(f"Current version: {sys.version}")
        return False
    print(f"✓ Python version: {sys.version.split()[0]}")
    return True

def check_node_version():
    """Check if Node.js is installed and compatible"""
    try:
        result = subprocess.run(["node", "--version"], capture_output=True, text=True)
        if result.returncode == 0:
            version = result.stdout.strip()
            print(f"✓ Node.js version: {version}")
            return True
    except FileNotFoundError:
        pass
    
    print("Error: Node.js is not installed or not in PATH")
    print("Please install Node.js 18+ from https://nodejs.org/")
    return False

def setup_backend():
    """Set up the backend environment"""
    print("\n🔧 Setting up backend...")
    
    backend_dir = Path("backend")
    if not backend_dir.exists():
        print("Error: Backend directory not found")
        return False
    
    # Create virtual environment
    venv_path = backend_dir / ".venv"
    if not venv_path.exists():
        print("Creating Python virtual environment...")
        if not run_command(f"python -m venv {venv_path}", cwd=backend_dir):
            return False
    
    # Determine activation script path
    if os.name == 'nt':  # Windows
        activate_script = venv_path / "Scripts" / "activate.bat"
        pip_path = venv_path / "Scripts" / "pip"
    else:  # Unix/Linux/MacOS
        activate_script = venv_path / "bin" / "activate"
        pip_path = venv_path / "bin" / "pip"
    
    # Install requirements
    print("Installing Python dependencies...")
    if not run_command(f"{pip_path} install --upgrade pip", cwd=backend_dir):
        return False
    
    if not run_command(f"{pip_path} install -r requirements.txt", cwd=backend_dir):
        return False
    
    # Create .env file if it doesn't exist
    env_file = backend_dir / ".env"
    env_example = backend_dir / "env.example"
    if not env_file.exists() and env_example.exists():
        print("Creating .env file from template...")
        shutil.copy(env_example, env_file)
        print("⚠️  Please update the .env file with your API keys")
    
    print("✓ Backend setup complete")
    return True

def setup_frontend():
    """Set up the frontend environment"""
    print("\n🔧 Setting up frontend...")
    
    # Install Node.js dependencies
    print("Installing Node.js dependencies...")
    if not run_command("npm install"):
        return False
    
    # Create .env file if it doesn't exist
    env_file = Path(".env")
    env_example = Path("env.example")
    if not env_file.exists() and env_example.exists():
        print("Creating .env file from template...")
        shutil.copy(env_example, env_file)
    
    print("✓ Frontend setup complete")
    return True

def create_startup_scripts():
    """Create startup scripts for easy development"""
    print("\n📝 Creating startup scripts...")
    
    # Windows batch file
    start_backend_bat = Path("start_backend.bat")
    with open(start_backend_bat, 'w') as f:
        f.write("""@echo off
echo Starting AI Stock Analyst Backend...
cd backend
call .venv\\Scripts\\activate
uvicorn main:app --reload --host 127.0.0.1 --port 8000
pause
""")
    
    start_frontend_bat = Path("start_frontend.bat")
    with open(start_frontend_bat, 'w') as f:
        f.write("""@echo off
echo Starting AI Stock Analyst Frontend...
npm run dev
pause
""")
    
    # Unix shell script
    start_backend_sh = Path("start_backend.sh")
    with open(start_backend_sh, 'w') as f:
        f.write("""#!/bin/bash
echo "Starting AI Stock Analyst Backend..."
cd backend
source .venv/bin/activate
uvicorn main:app --reload --host 127.0.0.1 --port 8000
""")
    
    start_frontend_sh = Path("start_frontend.sh")
    with open(start_frontend_sh, 'w') as f:
        f.write("""#!/bin/bash
echo "Starting AI Stock Analyst Frontend..."
npm run dev
""")
    
    # Make shell scripts executable on Unix systems
    if os.name != 'nt':
        os.chmod(start_backend_sh, 0o755)
        os.chmod(start_frontend_sh, 0o755)
    
    print("✓ Startup scripts created")
    return True

def print_next_steps():
    """Print next steps for the user"""
    print("\n🎉 Setup complete! Next steps:")
    print("\n1. Configure API Keys:")
    print("   - Edit backend/.env and add your API keys:")
    print("     - ALPHA_VANTAGE_API_KEY (get from https://www.alphavantage.co/support/#api-key)")
    print("     - NEWS_API_KEY (get from https://newsapi.org/register)")
    
    print("\n2. Start the application:")
    print("   - Backend: Run 'start_backend.bat' (Windows) or './start_backend.sh' (Unix)")
    print("   - Frontend: Run 'start_frontend.bat' (Windows) or './start_frontend.sh' (Unix)")
    print("   - Or manually:")
    print("     - Backend: cd backend && .venv\\Scripts\\activate && uvicorn main:app --reload")
    print("     - Frontend: npm run dev")
    
    print("\n3. Access the application:")
    print("   - Frontend: http://localhost:5173")
    print("   - Backend API: http://localhost:8000")
    print("   - API Docs: http://localhost:8000/docs")
    
    print("\n4. Test with a stock symbol:")
    print("   - Try searching for: AAPL, MSFT, GOOGL, TSLA, etc.")
    
    print("\n📚 Features included:")
    print("   - Real-time stock data and charts")
    print("   - Technical analysis with 20+ indicators")
    print("   - Sentiment analysis from news and social media")
    print("   - Machine learning price predictions")
    print("   - AI-powered investment recommendations")
    print("   - Comprehensive news analysis")

def main():
    """Main setup function"""
    print("🚀 AI Stock Analyst MVP Setup")
    print("=" * 40)
    
    # Check requirements
    if not check_python_version():
        return False
    
    if not check_node_version():
        return False
    
    # Setup backend
    if not setup_backend():
        print("❌ Backend setup failed")
        return False
    
    # Setup frontend
    if not setup_frontend():
        print("❌ Frontend setup failed")
        return False
    
    # Create startup scripts
    if not create_startup_scripts():
        print("❌ Failed to create startup scripts")
        return False
    
    print_next_steps()
    return True

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)
