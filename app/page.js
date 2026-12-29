import Confetti from "./confetti.js";

export const dynamic = "force-dynamic";

async function getTotalPublishedContents() {
  try {
    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1",
      { cache: "no-store" },
    );

    if (!response.ok) {
      return null;
    }

    return response.headers.get("x-pagination-total-rows");
  } catch {
    return null;
  }
}

export default async function Home() {
  const unusedVariable = "erro intencional para validar CI";
  const totalContents = await getTotalPublishedContents();

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        fontFamily: "system-ui, -apple-system, sans-serif",
        padding: "1.5rem",
      }}
    >
      <Confetti />
      <h1>Em Construção</h1>
      <p style={{ maxWidth: "600px", fontSize: "1.125rem", lineHeight: 1.6 }}>
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdo
        com valor concreto
      </p>
      <p style={{ marginTop: "1rem", fontSize: "1rem" }}>
        Total de conteúdos publicados no TabNews:{" "}
        <strong>{totalContents ?? "Indisponível no momento"}</strong>
      </p>
      <p style={{ marginTop: "0.5rem" }}>
        <a
          href="https://www.tabnews.com.br"
          target="_blank"
          rel="noopener noreferrer"
        >
          Acessar o site oficial do TabNews
        </a>
      </p>
    </main>
  );
}
