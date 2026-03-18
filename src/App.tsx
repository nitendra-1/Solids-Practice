import './App.css'
import ISPIssue from './components/problems/ISP'
import LSPIssue from './components/problems/LSP'
import OpenAndClosedIssue from './components/problems/OpenAndClosed'
import BadSRPExample from './components/problems/SRP'
import ISPFixed from './components/solutions/ISP'
import LSPFixed from './components/solutions/LSP'
import OpenAndClosedFixed from './components/solutions/OpenAndClosed'
import BadSRPExampleFixed from './components/solutions/SRP'

function App() {

  return (
    <>
      <section style={{display: 'flex', justifyContent: 'space-between', marginBottom: 32}}>
        <BadSRPExample/>
        <BadSRPExampleFixed />
      </section>
      <section style={{display: 'flex', justifyContent: 'space-between', marginBottom: 32}}>
        <OpenAndClosedIssue />
        <OpenAndClosedFixed />
      </section>
       <section style={{display: 'flex', justifyContent: 'space-between', marginBottom: 32}}>
        <LSPIssue />
        <LSPFixed />
      </section>
       <section style={{display: 'flex', justifyContent: 'space-between', marginBottom: 32}}>
        <ISPIssue />
        <ISPFixed />
      </section>
    </>
  )
}

export default App
