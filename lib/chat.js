import { useEffect, useRef, useState } from "react";
import { getSupabase, supabaseConfigured } from "./supabase";

const PAROLE_BLOCCATE = [
  "cazzo", "stronzo", "merda", "vaffanculo", "puttana", "troia", "coglione",
  "bastardo", "figa", "minchia", "porcodio", "dio cane", "negro", "frocio"
];

export function pulisciTesto(testo) {
  let out = testo;
  PAROLE_BLOCCATE.forEach((p) => {
    const re = new RegExp(p.replace(/ /g, "\\s+"), "gi");
    out = out.replace(re, "*".repeat(p.length));
  });
  return out;
}

export function useChat(limite) {
  const [messaggi, setMessaggi] = useState([]);
  const [caricando, setCaricando] = useState(true);
  const [errore, setErrore] = useState(null);
  const caricato = useRef(false);

  useEffect(() => {
    if (caricato.current) return;
    caricato.current = true;

    const sb = getSupabase();
    if (!sb) {
      setCaricando(false);
      setErrore("config");
      return;
    }

    let query = sb
      .from("messaggi")
      .select("id, created_at, nickname, testo")
      .eq("bloccato", false)
      .order("created_at", { ascending: false });

    query = limite ? query.limit(limite) : query.limit(200);

    query.then(({ data, error }) => {
      if (error) {
        setErrore(error.message);
      } else {
        setMessaggi((data || []).reverse());
      }
      setCaricando(false);
    });

    const canale = sb
      .channel("messaggi-live")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "messaggi" },
        (payload) => {
          const nuovo = payload.new;
          if (nuovo.bloccato) return;
          setMessaggi((m) => {
            if (m.some((x) => x.id === nuovo.id)) return m;
            const aggiornati = [...m, nuovo];
            return limite ? aggiornati.slice(-limite) : aggiornati;
          });
        }
      )
      .subscribe();

    return () => {
      sb.removeChannel(canale);
    };
  }, [limite]);

  async function invia(nickname, testo) {
    const sb = getSupabase();
    if (!sb) return { error: "config" };

    const pulito = pulisciTesto(testo.trim()).slice(0, 500);
    const nome = nickname.trim().slice(0, 24);
    if (!nome || !pulito) return { error: "vuoto" };

    const { error } = await sb
      .from("messaggi")
      .insert({ nickname: nome, testo: pulito });

    return { error: error ? error.message : null };
  }

  return { messaggi, caricando, errore, invia, configurato: supabaseConfigured };
}

export function formatOra(iso) {
  try {
    return new Date(iso).toLocaleTimeString("it-IT", {
      hour: "2-digit",
      minute: "2-digit"
    });
  } catch {
    return "";
  }
}
