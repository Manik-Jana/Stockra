import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {faCirclePlus, faUser, faUserPlus, faMoneyBill1, faTerminal, faCoins} from '@fortawesome/free-solid-svg-icons'
import "./CreateTicket.css"

const CreateTicket = () => {
  return (
    <div className="CreateTicketContainer">
      <div className="conatiner">
        <div className="row1">
          <div className="col1">

            <h4><FontAwesomeIcon icon={faCirclePlus} />Account Opening</h4>
            <a href=" ">Online Account Opening</a>
            <br />
            <a href=" ">Offline Account Opening</a>
            <br />
            <a href=" ">Opening</a>
            <br />
            <a href=" ">NRI Account Opening</a>
            <br />
            <a href=" ">Charges at Stockra</a>
            <br />
            <a href=" ">Stockra IDFC FIRST Bank 3-in-1 Account</a>
            <br />
            <a href=" ">Getting Started</a>
            <br />
          </div>

          <div className="col2">
            <h4><FontAwesomeIcon icon={faUser} />Your Stockra Account</h4>
            <a href=" ">Login Credentials</a>
            <br />
            <a href=" ">Account Modification and Segment Addition</a>
            <br />
            <a href=" ">DP ID and bank details</a>
            <br />
            <a href=" ">Your Profile</a>
            <br />
            <a href=" ">Transfer and conversion of shares</a>
          </div>

          <div className="col3">
            <h4><FontAwesomeIcon icon={faUserPlus} />Stockra Account</h4>
            <a href=" ">Margin/leverage, Product and Order types</a>
            <br />
            <a href=" ">Kite Web and Mobile</a>
            <br />
            <a href=" ">Corporate Actions</a>
            <br />
            <a href=" ">Sentinel</a>
            <br />
            <a href=" ">Kite API</a>
            <br />
            <a href=" ">Pi and other platforms</a>
            <br />
            <a href=" ">Stockreports+</a>
            <br />
            <a href=" ">GTT</a>
          </div>

        </div>

        <div className="row2">

          <div className="col1">
            <h4><FontAwesomeIcon icon={faMoneyBill1} />Funds</h4>
            <a href=" ">Adding Funds</a>
            <br />
            <a href=" ">Fund Withdrawal</a>
            <br />
            <a href=" ">eMandates</a>
            <br />
            <a href=" ">Adding Bank Account</a>
            <br />
          </div>
          
          <div className="col2">
            <h4><FontAwesomeIcon icon={faTerminal} />Console</h4>
            <a href=" ">Reports</a>
            <br />
            <a href=" ">Ledger</a>
            <br />
            <a href=" ">Portfolio</a>
            <br />
            <a href=" ">60 Day Challenge</a>
            <br />
          </div>

          <div className="col3">
            <h4><FontAwesomeIcon icon={faCoins} />Coin</h4>
            <a href=" ">Understanding Mutual Funds</a>
            <br />
            <a href=" ">About Coin</a>
            <br />
            <a href=" ">Buying and Selling through Coin</a>
            <br />
            <a href=" ">Starting an SIP</a>
            <br />
          </div>

        </div>
      </div>
    </div>
  )
}

export default CreateTicket