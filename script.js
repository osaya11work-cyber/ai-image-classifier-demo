let net;

async function loadModel() {
  net = await mobilenet.load();
  console.log("モデル読み込み完了");
}

loadModel();

const imageUpload = document.getElementById("imageUpload");
const preview = document.getElementById("preview");
const result = document.getElementById("result");

let imgElement = null;

imageUpload.addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (e) => {
    preview.innerHTML = "";
    imgElement = document.createElement("img");
    imgElement.src = e.target.result;
    imgElement.width = 300;
    preview.appendChild(imgElement);
  };
  reader.readAsDataURL(file);
});

document.getElementById("predictBtn").addEventListener("click", async () => {
  if (!imgElement) {
    alert("画像をアップロードしてください");
    return;
  }

  const predictions = await net.classify(imgElement);
  result.innerHTML = "<h2>分類結果</h2>";
  predictions.forEach(p => {
    result.innerHTML += `<p>${p.className} - ${(p.probability * 100).toFixed(2)}%</p>`;
  });
});
