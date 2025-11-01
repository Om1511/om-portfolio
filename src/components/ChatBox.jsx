import React, {useState, useEffect, useRef} from 'react'

function ChatBubble({who, text}){
  return (
    <div className={'bubble ' + (who==='me' ? 'me' : 'bot')}>
      <pre>{text}</pre>
    </div>
  )
}

export default function ChatBox(){
  const [open, setOpen] = useState(false)
  const [text, setText] = useState('')
  const [msgs, setMsgs] = useState(()=> {
    try {
      return JSON.parse(localStorage.getItem('om_chat')) || []
    } catch(e){
      return []
    }
  })
  const ref = useRef()
  useEffect(()=> {
    localStorage.setItem('om_chat', JSON.stringify(msgs))
    if(ref.current) ref.current.scrollTop = ref.current.scrollHeight
  }, [msgs])

  function send(){
    if(!text.trim()) return
    const m = {who:'me', text:text.trim(), t: Date.now()}
    setMsgs(s=>[...s, m])
    setText('')
    // simple simulated bot reply
    setTimeout(()=> {
      setMsgs(s=>[...s, {who:'bot', text:'(local) Received: ' + m.text, t: Date.now()}])
    }, 500)
  }

  return (
    <>
      <button className="chat-toggle" onClick={()=>setOpen(o=>!o)}>{open ? '✕' : '💬'}</button>
      <div className={'chat-window ' + (open ? 'open' : '')}>
        <div className="chat-header">Om's Local Chat (no server)</div>
        <div className="chat-body" ref={ref}>
          {msgs.map((m,i)=>(<ChatBubble key={i} who={m.who} text={m.text}/>))}
        </div>
        <div className="chat-input">
          <input placeholder="Type a message..." value={text} onChange={e=>setText(e.target.value)} onKeyDown={e=> e.key==='Enter' && send() }/>
          <button onClick={send}>Send</button>
        </div>
      </div>
    </>
  )
}
