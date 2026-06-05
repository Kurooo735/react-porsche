import React from 'react'
import gallery1 from '/public/image/gallery1.jpg'
import gallery2 from '/public/image/gallery2.jpg'
import gallery3 from '/public/image/gallery3.jpg'

const Gallery = () => {
  return (
    <>
    <section className="gallery">
            <div className="container">
                <h2 className="gallery-title title">GALLERY</h2>
                <div className="gallery-box">
                    <img src={gallery1} alt="" className="gallery-box-img"/>
                    <img src={gallery2} alt="" className="gallery-box-img"/>
                    <img src={gallery3} alt="" className="gallery-box-img"/>
                </div>
            </div>
    </section>
    </>
  )
}

export default Gallery