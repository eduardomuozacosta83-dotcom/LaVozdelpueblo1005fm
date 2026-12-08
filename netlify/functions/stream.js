exports.handler = async function () {
  try {
    const res = await fetch("https://lavozdelpueblo100punto5fm.ismyradio.com", {
      headers: { "User-Agent": "Mozilla/5.0" }
    });
    const html = await res.text();
    const match = html.match(/https:\/\/[^"'\s]+\/07eLG[^"'\s]*/);

    if (match && match[0]) {
      return {
        statusCode: 200,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: match[0] })
      };
    }
    return { statusCode: 404, body: JSON.stringify({ error: "Sin señal" }) };
  } catch (e) {
    return { statusCode: 500, body: JSON.stringify({ error: e.message }) };
  }
};
