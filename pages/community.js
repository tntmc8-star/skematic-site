import ChatBox from "../components/ChatBox";

export default function Community() {
  return (
    <>
      <section className="section" style={{ paddingTop: 0 }}>
        <h1>Community</h1>
        <p className="sub">La chat degli ascoltatori di SKEMATIC.</p>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <ChatBox limite={200} altezza={460} />
      </section>
    </>
  );
}

