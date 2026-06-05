import React from 'react'

const Footer = () => {
  return (
    <>
    <footer class="footer">
        <div class="container">
            <div class="footer-box">
                <div class="footer-left">
                    <form  class="footer-form">
                        <input type="text" class="footer-form-input" placeholder="First Name"/>
                        <input type="text" class="footer-form-input" placeholder="Last Name"/>
                        <input type="text" class="footer-form-input" placeholder="Email address"/>
                        <button class="footer-form-btn">SUBMIT</button>
                    </form>
                </div>
                <div class="footer-right">
                    <div class="footer-item">
                        <h2 class="footer-item-title">CONTACT</h2>
                        <ul class="footer-item-list">
                            <li><a href="tel:+998907777777" class="footer-item-link">998 98 888 98 98</a></li>
                            <li><a href="mailto:porshe@gmail.com" class="footer-item-link">porshe@gmail.com</a></li>
                            <li><a title="Это zipcode" href="#" class="footer-item-link">zipcode 32323232</a></li>
                        </ul>
                    </div>
                    <div class="footer-item">
                        <h2 class="footer-item-title">SOCIAL</h2>
                        <ul class="footer-item-list">
                            <li><a href="#" class="footer-item-link">Instagram</a></li>
                            <li><a href="#" class="footer-item-link">Facebook</a></li>
                            <li><a href="#" class="footer-item-link">Telegram</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </footer>
    </>
  )
}

export default Footer