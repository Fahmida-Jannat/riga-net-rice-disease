# RiGA-Net static research website

This folder is a zero-cost GitHub Pages website. It presents the final RiGA-Net research model and provides an upload interface.

## Publish it free with GitHub Pages

1. Create an empty **public** GitHub repository named `riga-net-rice-disease`.
2. Upload the **contents of this folder**, including the hidden `.github` folder.
3. On GitHub: **Settings → Pages → Build and deployment → Source → GitHub Actions**.
4. Push/commit to the `main` branch. The **Actions** tab will publish the site.
5. GitHub will show the final link in **Settings → Pages**. It will normally be:
   `https://YOUR-GITHUB-USERNAME.github.io/riga-net-rice-disease/`

## Run a free local live demo

The static site deliberately does not upload the 226 MB TensorFlow model to public GitHub.

From the complete downloaded package, open two terminals:

```bash
# Terminal 1: backend
cd backend
pip install -r requirements.txt
uvicorn app:app --host 127.0.0.1 --port 8000
```

```bash
# Terminal 2: frontend
cd frontend
python -m http.server 8080
```

Then open:

`http://127.0.0.1:8080/?api=http://127.0.0.1:8000`

The image upload then uses the real selected Fine-tuned ResNet50 + RiGA-Net 2GCN checkpoint and returns the prediction, probability scores, and Grad-CAM overlay.
