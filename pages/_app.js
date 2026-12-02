import Head from "next/head";
import "../styles/globals.css";
import { PlayerProvider } from "../lib/PlayerContext";
import Player from "../components/Player";
import Nav from "../components/Nav";

export default function App({ Component, pageProps }) {
  return (
    <PlayerProvider>
      <Head>
        <title>SKEMATIC — Sito ufficiale</title>
        <meta name="description" content="Musica, video e community di SKEMATIC." />
      </Head>
      <Nav />
      <main className="page">
        <Component {...pageProps} />
      </main>
      <Player />
    </PlayerProvider>
  );
}
