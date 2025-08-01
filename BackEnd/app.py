from flask import Flask, request, send_file, after_this_request
from flask_cors import CORS
import yt_dlp
import uuid
import os

app = Flask(__name__)

# السماح للطلبات الجاية من Vite (React)
CORS(app)

@app.route('/download', methods=['POST'])
def download_video():
    print("وصل POST على /download")
    data = request.get_json()
    url = data.get('url')
    if not url:
        return {"error": "No URL provided"}, 400

    video_id = str(uuid.uuid4())
    output_path = f"{video_id}.mp4"

    ydl_opts = {
        'outtmpl': output_path,
        'format': 'bestvideo+bestaudio/best',
        'merge_output_format': 'mp4'
    }

    try:
        with yt_dlp.YoutubeDL(ydl_opts) as ydl:
            ydl.download([url])
    except Exception as e:
        return {"error": str(e)}, 500

    @after_this_request
    def remove_file(response):
        try:
            os.remove(output_path)
        except Exception as e:
            print(f"Error deleting file: {e}")
        return response

    return send_file(output_path, as_attachment=True, mimetype="video/mp4")

if __name__ == '__main__':
    app.run(debug=True)
