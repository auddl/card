(() => {
  const btn = document.getElementById("savePng");
  if (!btn) return;

  const setBusy = (busy) => {
    btn.disabled = busy;
    btn.textContent = busy ? "저장 중…" : "PNG로 저장";
  };

  const downloadBlob = (blob, filename) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  btn.addEventListener("click", async () => {
    if (typeof html2canvas !== "function") {
      alert("저장 기능을 불러오지 못했습니다. 인터넷 연결 후 다시 시도해 주세요.");
      return;
    }

    setBusy(true);
    document.body.classList.add("is-exporting");

    try {
      const canvas = await html2canvas(document.body, {
        useCORS: true,
        allowTaint: true,
        backgroundColor: "#071018",
        scale: Math.min(2, window.devicePixelRatio || 2),
        logging: false,
        windowWidth: document.documentElement.clientWidth,
        windowHeight: document.documentElement.clientHeight,
      });

      await new Promise((resolve) => {
        canvas.toBlob(
          (blob) => {
            if (!blob) {
              alert("이미지 생성에 실패했습니다.");
              resolve();
              return;
            }
            downloadBlob(blob, "이상명-웹명함.png");
            resolve();
          },
          "image/png"
        );
      });
    } catch (err) {
      console.error(err);
      alert("명함 저장 중 오류가 발생했습니다.");
    } finally {
      document.body.classList.remove("is-exporting");
      setBusy(false);
    }
  });
})();
