import React from 'react'
import Bronchure from '../components/resources/Bronchure'
import Managing from '../components/resources/Managing'
import Journey from '../components/resources/Journey'
import Case from '../components/resources/Case'
import Newsletter from '../components/resources/Newsletter'
import Conversation from '../components/services/Conversation'

export default function Resource() {
  return (
    <div>
      <Bronchure />
      <Managing />
      <Journey />
      <Case />
      <Newsletter />
      <Conversation />
    </div>
  )
}
