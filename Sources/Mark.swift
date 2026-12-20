import AppKit

// Hummingbird in profile. Paths use a 100 × 100 artboard, y up.
func mark(size:CGFloat) -> NSImage {
    let img=NSImage(size:NSSize(width:size,height:size),flipped:false){ rect in
        guard let c=NSGraphicsContext.current?.cgContext else{return false}
        c.scaleBy(x:rect.width/100,y:rect.height/100)
        c.setFillColor(NSColor.black.cgColor)
        silhouette(c)
        return true
    }
    img.isTemplate=true
    return img
}

func silhouette(_ c:CGContext){
    c.move(to:CGPoint(x:0,y:60))
    c.addLine(to:CGPoint(x:30,y:57))
    c.addCurve(to:CGPoint(x:48,y:63),control1:CGPoint(x:36,y:67),control2:CGPoint(x:43,y:66))
    c.addCurve(to:CGPoint(x:59,y:55),control1:CGPoint(x:53,y:62),control2:CGPoint(x:54,y:56))
    c.addCurve(to:CGPoint(x:96,y:93),control1:CGPoint(x:67,y:78),control2:CGPoint(x:81,y:83))
    c.addCurve(to:CGPoint(x:65,y:42),control1:CGPoint(x:93,y:68),control2:CGPoint(x:80,y:51))
    c.addLine(to:CGPoint(x:85,y:13));c.addLine(to:CGPoint(x:72,y:17))
    c.addLine(to:CGPoint(x:71,y:8));c.addLine(to:CGPoint(x:55,y:30))
    c.addCurve(to:CGPoint(x:29,y:52),control1:CGPoint(x:38,y:33),control2:CGPoint(x:36,y:43))
    c.closePath();c.addEllipse(in:CGRect(x:35,y:54,width:6,height:6))
    c.drawPath(using:.eoFill)
    c.move(to:CGPoint(x:54,y:64))
    c.addCurve(to:CGPoint(x:47,y:94),control1:CGPoint(x:47,y:76),control2:CGPoint(x:48,y:82))
    c.addQuadCurve(to:CGPoint(x:63,y:73),control:CGPoint(x:59,y:83))
    c.closePath();c.fillPath()
}
