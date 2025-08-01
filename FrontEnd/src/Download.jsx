import React, { useState } from "react";

function Download() {
    const [url, setUrl] = useState("");
    const [loading, setLoading] = useState(false);

    const handleDownload = async () => {
        if (!url) return alert("من فضلك أدخل رابط الفيديو");

        try {
            setLoading(true);
            const response = await fetch("http://localhost:5000/download", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ url }),
            });

            if (!response.ok) throw new Error("فشل التحميل");

            const blob = await response.blob();
            const blobUrl = window.URL.createObjectURL(blob);

            const a = document.createElement("a");
            a.href = blobUrl;
            a.download = "video.mp4";
            a.click();
            window.URL.revokeObjectURL(blobUrl);
        } catch (error) {
            alert("حدث خطأ أثناء التنزيل");
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">
            <h1>تحميل فيديو من اليوتيوب</h1>
            <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="أدخل رابط الفيديو"
                className="input"
            />
            <button onClick={handleDownload} disabled={loading} className="button">
                {loading ? "جاري التحميل..." : "تحميل"}
            </button>
        </div>
    );
}

export default Download;
