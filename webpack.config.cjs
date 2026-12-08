const path = require("path");

const fs = require("fs");
const babel = require("@babel/core");

function loadPortfolioData() {
  const code = fs.readFileSync(path.resolve(__dirname, "src/data.ts"), "utf8");
  const out = babel.transformSync(code, {
    filename: "data.ts",
    babelrc: false,
    configFile: false,
    presets: [["@babel/preset-env", { targets: { node: "current" }, modules: "commonjs" }], "@babel/preset-typescript"]
  }).code;
  const mod = { exports: {} };
  new Function("module", "exports", out)(mod, mod.exports);
  return mod.exports.portfolioData;
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function buildSeoHtml() {
  const d = loadPortfolioData();
  return `
    <h1>${esc(d.name)}</h1>
    <p><strong>${esc(d.role)}</strong></p>
    <p>${esc(d.availability)}</p>
    <p>${esc(d.summary)}</p>
    <p>${d.developer.bio.map(esc).join(" ")}</p>
    <h2>Selected work</h2>
    <ul>${d.selectedWork.map((w) => `<li><strong>${esc(w.title)}</strong> (${esc(w.context)}): ${esc(w.summary)}</li>`).join("")}</ul>
    <h2>Experience</h2>
    <ul>${d.experience.map((e) => `<li><strong>${esc(e.role)}</strong>, ${esc(e.company)} (${esc(e.period)}): ${esc(e.summary)}</li>`).join("")}</ul>
    <h2>Skills</h2>
    <ul>${d.skillGroups.map((g) => `<li><strong>${esc(g.title)}:</strong> ${g.skills.map(esc).join(", ")}</li>`).join("")}</ul>
    <h2>Certification</h2>
    <p>${d.certifications.map((c) => `${esc(c.title)}, ${esc(c.issuer)} (${esc(c.issued)} - ${esc(c.expires)})`).join("; ")}</p>
    <p><a href="/assets/Ankit_Goel_Java_Backend_Engineer_Resume.pdf">Resume (PDF)</a> &middot; <a href="https://www.linkedin.com/in/ankitgoel589">LinkedIn</a> &middot; <a href="mailto:ankitgoel589@gmail.com">ankitgoel589@gmail.com</a></p>`;
}
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = {
  entry: "./src/main.tsx",
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "bundle.[contenthash].js",
    clean: true,
    assetModuleFilename: "assets/[name][ext]"
  },
  resolve: {
    extensions: [".tsx", ".ts", ".js"]
  },
  module: {
    rules: [
      {
        test: /\.[jt]sx?$/,
        exclude: /node_modules/,
        use: {
          loader: "babel-loader",
          options: {
            presets: [
              ["@babel/preset-env", { targets: "defaults" }],
              ["@babel/preset-react", { runtime: "automatic" }],
              "@babel/preset-typescript"
            ]
          }
        }
      },
      {
        test: /\.css$/,
        use: ["style-loader", "css-loader"]
      },
      {
        test: /og-image\.png$/i,
        type: "asset/resource",
        generator: { filename: "[name][ext]" }
      },
      {
        test: /\.(png|jpe?g|webp|svg)$/i,
        exclude: /og-image\.png$/i,
        type: "asset/resource"
      },
      {
        test: /\.pdf$/i,
        type: "asset/resource"
      }
    ]
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: "./src/index.html",
      templateParameters: { seoHtml: buildSeoHtml() }
    })
  ],
  devServer: {
    static: [
      {
        directory: __dirname
      }
    ],
    port: 3000,
    hot: true,
    open: false
  }
};
