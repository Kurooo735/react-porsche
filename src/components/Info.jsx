import React from 'react'
import info from '/public/image/info.png'
const Info = () => {
  return (
    <>
    <section className="info">
            <div className="container">
               <div className="info-box">
                    <div className="info-left">
                        <h2 className="info-left-title title">PORSCHE 911 GT3 R5</h2>
                        <p className="info-left-text text">The Porsche 911 GT3 R (or 911 GT3 R5) is a specialized race car designed for participation in various racing series, including GT championships and other international competitions.</p>
                        <p className="info-left-text">It represents an enhanced version of the legendary Porsche 911, with a reinforced structure, improved aerodynamic characteristics, and a powerful engine to ensure maximum performance on the track.</p>
                    </div>
                    <div className="info-right">
                        <img src={info} className="info-right-img" alt="" />
                    </div>
               </div>
            </div>
        </section>
    </>
  )
}

export default Info