// GitHub Pages has no server-side routing: serving index.html as 404.html
// lets deep links like /projects/kamenitza load the app directly.
import { copyFileSync } from "node:fs";
copyFileSync("dist/index.html", "dist/404.html");
