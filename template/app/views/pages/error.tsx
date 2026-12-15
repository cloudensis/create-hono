import { Layout } from "../layout.tsx";

type Props = { title: string; description: string };

/** 404・500 のページ。検索結果には出さない */
export function ErrorPage({ title, description }: Props) {
  return (
    <Layout title={title} description={description} noindex>
      <h1>{title}</h1>
      <p>{description}</p>
    </Layout>
  );
}
