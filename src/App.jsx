import { useState } from 'react'
import { format } from "date-fns";

// formatDistance(subDays(new Date(), 3), new Date(), { addSuffix: true });
// //=> "3 days ago"

function App() {

  return (
        <div className='current-time'>
          <p> {format(new Date(), 'PPPPppp')} </p>
        </div>
  )
}

export default App
