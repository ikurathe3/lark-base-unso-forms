import { defineConfig } from 'vite';

// GitHub Pages のサブパス（/<リポジトリ名>/）でも動くように相対パスで出力する
// __BUILD_TIME__：画面に版（ビルド日時）を表示し、更新の確認に使う
export default defineConfig({
  base: './',
  build: { outDir: 'dist', target: 'es2020', chunkSizeWarningLimit: 1500 },
  define: { __BUILD_TIME__: JSON.stringify(new Date().toISOString()) },
});
