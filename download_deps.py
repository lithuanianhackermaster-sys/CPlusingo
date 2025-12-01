import urllib.request
import os

# Ensure we are in the right directory
target_dir = os.path.join(os.path.dirname(__file__), 'static')
if not os.path.exists(target_dir):
    os.makedirs(target_dir)

urls = {
    "vue.global.js": "https://unpkg.com/vue@3/dist/vue.global.js",
    "tailwindcss.js": "https://cdn.tailwindcss.com"
}

for filename, url in urls.items():
    file_path = os.path.join(target_dir, filename)
    try:
        print(f"Downloading {filename} to {file_path}...")
        # Use a user agent to avoid 403s
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req) as response, open(file_path, 'wb') as out_file:
            out_file.write(response.read())
        print(f"Successfully downloaded {filename}")
    except Exception as e:
        print(f"Failed to download {filename}: {e}")
