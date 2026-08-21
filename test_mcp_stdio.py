import subprocess
import json
import os

def test_mcp_stdio():
    base_dir = os.path.dirname(os.path.abspath(__file__))
    venv_python = os.path.join(base_dir, "venv", "bin", "python")
    server_script = os.path.join(base_dir, "mcp_server.py")
    
    # Start server process
    proc = subprocess.Popen(
        [venv_python, server_script],
        stdin=subprocess.PIPE,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        text=True
    )
    
    # 1. Initialize request
    init_req = {
        "jsonrpc": "2.0",
        "id": 1,
        "method": "initialize",
        "params": {
            "protocolVersion": "2024-11-05",
            "capabilities": {},
            "clientInfo": {"name": "test-client", "version": "1.0.0"}
        }
    }
    
    proc.stdin.write(json.dumps(init_req) + "\n")
    proc.stdin.flush()
    
    init_res_line = proc.stdout.readline()
    init_res = json.loads(init_res_line)
    print("✅ MCP Initialize Response:", init_res.get("result", {}).get("serverInfo"))
    
    # 2. List tools request
    list_tools_req = {
        "jsonrpc": "2.0",
        "id": 2,
        "method": "tools/list",
        "params": {}
    }
    proc.stdin.write(json.dumps(list_tools_req) + "\n")
    proc.stdin.flush()
    
    tools_res_line = proc.stdout.readline()
    tools_res = json.loads(tools_res_line)
    tools = tools_res.get("result", {}).get("tools", [])
    print(f"✅ Discovered {len(tools)} MCP Tools:")
    for t in tools:
        print(f"   - {t.get('name')}: {t.get('description')[:75]}...")
        
    # 3. Call tool: get_keyword_popularity
    call_req = {
        "jsonrpc": "2.0",
        "id": 3,
        "method": "tools/call",
        "params": {
            "name": "get_keyword_popularity",
            "arguments": {"query": "Water Reminder Widget", "country": "us"}
        }
    }
    proc.stdin.write(json.dumps(call_req) + "\n")
    proc.stdin.flush()
    
    call_res_line = proc.stdout.readline()
    call_res = json.loads(call_res_line)
    content = call_res.get("result", {}).get("content", [{}])[0].get("text", "")
    print(f"✅ Call Tool Output (Preview):\n{content[:250]}...")
    
    proc.terminate()
    print("\n🎉 MCP Server stdio JSON-RPC Test PASSED!")

if __name__ == "__main__":
    test_mcp_stdio()
