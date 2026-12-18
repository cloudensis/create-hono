import { Layout } from "../layout.tsx";

export function HomePage() {
  return (
    <Layout title="掲示板" description="だれでも書き込める掲示板です。">
      <h1>掲示板</h1>
      <p>だれでも書き込める掲示板です。</p>
      <p>
        <a href="/posts">投稿を見る</a>
      </p>
    </Layout>
  );
}
