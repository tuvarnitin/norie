'use client';

import { useRef, useState } from 'react';

export default function Newsletter() {
  const [msg, setMsg] = useState('');
  const input = useRef(null);

  const onSubmit = (e) => {
    e.preventDefault();
    const v = input.current.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) {
      setMsg('Please enter a valid email address.');
      input.current.focus();
      return;
    }
    setMsg('Valid address. This is a frontend prototype: nothing was sent or stored.');
  };

  return (
    <section id="news" className="sec light">
      <div className="wrap">
        <p className="lab" data-rv>Journal — private discovery</p>
        <h2 data-rv>LET THE NEXT CHAPTER FIND YOU.</h2>
        <p data-rv style={{ maxWidth: '50ch', marginTop: 18 }}>
          Receive notes from the house, new compositions, and invitations to discover what comes next.
        </p>
        <form id="nf" noValidate data-rv onSubmit={onSubmit}>
          <label htmlFor="em" className="lab" style={{ flexBasis: '100%' }}>Email address</label>
          <input id="em" ref={input} type="email" autoComplete="email" placeholder="you@example.com" required />
          <button className="btn" type="submit">Subscribe</button>
        </form>
        <p className="msg" id="nm" role="status">{msg}</p>
      </div>
    </section>
  );
}
