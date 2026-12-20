import AppKit
import ImageIO
import UniformTypeIdentifiers

@main struct Icon {
    static func main() throws {
        let root=URL(fileURLWithPath:"build/Perch.iconset")
        try FileManager.default.createDirectory(at:root,withIntermediateDirectories:true)
        for dim in [16,32,128,256,512] {
            for scale in [1,2] {
                let n=dim*scale
                let space=CGColorSpace(name:CGColorSpace.sRGB)!
                let c=CGContext(data:nil,width:n,height:n,bitsPerComponent:8,bytesPerRow:0,
                                space:space,bitmapInfo:CGImageAlphaInfo.premultipliedLast.rawValue)!
                func color(_ hex:Int)->CGColor{
                    CGColor(srgbRed:CGFloat((hex>>16)&255)/255,green:CGFloat((hex>>8)&255)/255,
                            blue:CGFloat(hex&255)/255,alpha:1)
                }
                func gradient(_ from:Int,_ to:Int,_ p:CGPoint,_ q:CGPoint){
                    let g=CGGradient(colorsSpace:space,colors:[color(from),color(to)] as CFArray,locations:nil)!
                    c.drawLinearGradient(g,start:p,end:q,options:[.drawsBeforeStartLocation,.drawsAfterEndLocation])
                }
                let f=CGFloat(n)/100
                c.scaleBy(x:f,y:f)
                let path=CGPath(roundedRect:CGRect(x:8,y:8,width:84,height:84),cornerWidth:19,cornerHeight:19,transform:nil)
                c.saveGState()
                c.setShadow(offset:CGSize(width:0,height:-1.6*f),blur:f*2.6,color:CGColor(gray:0,alpha:0.3))
                c.addPath(path);c.setFillColor(color(0x10473F));c.fillPath();c.restoreGState()
                c.addPath(path);c.clip()
                gradient(0x0A252C,0x2C8875,CGPoint(x:72,y:11),CGPoint(x:37,y:98))
                c.setFillColor(CGColor(gray:1,alpha:0.08))
                c.fillEllipse(in:CGRect(x:-12,y:41,width:60,height:60))
                c.setFillColor(CGColor(gray:1,alpha:0.04))
                c.fillEllipse(in:CGRect(x:52,y:13,width:51,height:51))
                c.setLineWidth(0.9);c.setStrokeColor(CGColor(gray:1,alpha:0.26));c.addPath(path);c.strokePath()
                c.translateBy(x:12.7,y:11.1);c.scaleBy(x:0.76,y:0.76)
                c.saveGState()
                c.setShadow(offset:CGSize(width:0,height:-2*f),blur:4*f,color:CGColor(gray:0,alpha:0.24))
                c.setFillColor(color(0xEFF7C6));silhouette(c)
                c.restoreGState()
                c.move(to:CGPoint(x:55,y:49))
                c.addCurve(to:CGPoint(x:96,y:93),control1:CGPoint(x:66,y:76),control2:CGPoint(x:83,y:81))
                c.addQuadCurve(to:CGPoint(x:60,y:36),control:CGPoint(x:94,y:61))
                c.closePath();c.saveGState();c.clip()
                gradient(0x68D7BA,0xF0FDD8,CGPoint(x:54,y:40),CGPoint(x:89,y:86))
                c.restoreGState()
                c.move(to:CGPoint(x:31,y:51))
                c.addQuadCurve(to:CGPoint(x:55,y:53),control:CGPoint(x:44,y:44))
                c.addQuadCurve(to:CGPoint(x:46,y:34),control:CGPoint(x:54,y:45))
                c.addQuadCurve(to:CGPoint(x:31,y:51),control:CGPoint(x:37,y:39))
                c.closePath();c.saveGState();c.clip()
                gradient(0xFAAD76,0xF06683,CGPoint(x:43,y:52),CGPoint(x:49,y:35))
                c.restoreGState()
                c.setFillColor(color(0x0A2931));c.fillEllipse(in:CGRect(x:34.5,y:53.5,width:7,height:7))
                let url=root.appendingPathComponent("icon_\(dim)x\(dim)"+(scale==2 ? "@2x" : "")+".png")
                let destination=CGImageDestinationCreateWithURL(url as CFURL,UTType.png.identifier as CFString,1,nil)!
                CGImageDestinationAddImage(destination,c.makeImage()!,nil)
                guard CGImageDestinationFinalize(destination) else {exit(1)}
            }
        }
    }
}
