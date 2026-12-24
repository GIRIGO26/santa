(()=>{var em=Object.create;var Lu=Object.defineProperty;var tm=Object.getOwnPropertyDescriptor;var nm=Object.getOwnPropertyNames;var im=Object.getPrototypeOf,rm=Object.prototype.hasOwnProperty;var sm=(i,e)=>()=>(e||i((e={exports:{}}).exports,e),e.exports);var om=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of nm(e))!rm.call(i,r)&&r!==t&&Lu(i,r,{get:()=>e[r],enumerable:!(n=tm(e,r))||n.enumerable});return i};var am=(i,e,t)=>(t=i!=null?em(im(i)):{},om(e||!i||!i.__esModule?Lu(t,"default",{value:i,enumerable:!0}):t,i));var Ad=sm((wd,Td)=>{var Ed=function(){var i=function(S,y){var v=236,A=17,b=S,R=t[y],E=null,_=0,x=null,w=[],L={},F=function(B,H){_=b*4+17,E=function(N){for(var Y=new Array(N),Z=0;Z<N;Z+=1){Y[Z]=new Array(N);for(var re=0;re<N;re+=1)Y[Z][re]=null}return Y}(_),U(0,0),U(_-7,0),U(0,_-7),j(),W(),fe(B,H),b>=7&&z(B),x==null&&(x=Fe(b,R,w)),ve(x,H)},U=function(B,H){for(var N=-1;N<=7;N+=1)if(!(B+N<=-1||_<=B+N))for(var Y=-1;Y<=7;Y+=1)H+Y<=-1||_<=H+Y||(0<=N&&N<=6&&(Y==0||Y==6)||0<=Y&&Y<=6&&(N==0||N==6)||2<=N&&N<=4&&2<=Y&&Y<=4?E[B+N][H+Y]=!0:E[B+N][H+Y]=!1)},q=function(){for(var B=0,H=0,N=0;N<8;N+=1){F(!0,N);var Y=r.getLostPoint(L);(N==0||B>Y)&&(B=Y,H=N)}return H},W=function(){for(var B=8;B<_-8;B+=1)E[B][6]==null&&(E[B][6]=B%2==0);for(var H=8;H<_-8;H+=1)E[6][H]==null&&(E[6][H]=H%2==0)},j=function(){for(var B=r.getPatternPosition(b),H=0;H<B.length;H+=1)for(var N=0;N<B.length;N+=1){var Y=B[H],Z=B[N];if(E[Y][Z]==null)for(var re=-2;re<=2;re+=1)for(var ye=-2;ye<=2;ye+=1)re==-2||re==2||ye==-2||ye==2||re==0&&ye==0?E[Y+re][Z+ye]=!0:E[Y+re][Z+ye]=!1}},z=function(B){for(var H=r.getBCHTypeNumber(b),N=0;N<18;N+=1){var Y=!B&&(H>>N&1)==1;E[Math.floor(N/3)][N%3+_-8-3]=Y}for(var N=0;N<18;N+=1){var Y=!B&&(H>>N&1)==1;E[N%3+_-8-3][Math.floor(N/3)]=Y}},fe=function(B,H){for(var N=R<<3|H,Y=r.getBCHTypeInfo(N),Z=0;Z<15;Z+=1){var re=!B&&(Y>>Z&1)==1;Z<6?E[Z][8]=re:Z<8?E[Z+1][8]=re:E[_-15+Z][8]=re}for(var Z=0;Z<15;Z+=1){var re=!B&&(Y>>Z&1)==1;Z<8?E[8][_-Z-1]=re:Z<9?E[8][15-Z-1+1]=re:E[8][15-Z-1]=re}E[_-8][8]=!B},ve=function(B,H){for(var N=-1,Y=_-1,Z=7,re=0,ye=r.getMaskFunction(H),G=_-1;G>0;G-=2)for(G==6&&(G-=1);;){for(var ne=0;ne<2;ne+=1)if(E[Y][G-ne]==null){var P=!1;re<B.length&&(P=(B[re]>>>Z&1)==1);var ce=ye(Y,G-ne);ce&&(P=!P),E[Y][G-ne]=P,Z-=1,Z==-1&&(re+=1,Z=7)}if(Y+=N,Y<0||_<=Y){Y-=N,N=-N;break}}},Se=function(B,H){for(var N=0,Y=0,Z=0,re=new Array(H.length),ye=new Array(H.length),G=0;G<H.length;G+=1){var ne=H[G].dataCount,P=H[G].totalCount-ne;Y=Math.max(Y,ne),Z=Math.max(Z,P),re[G]=new Array(ne);for(var ce=0;ce<re[G].length;ce+=1)re[G][ce]=255&B.getBuffer()[ce+N];N+=ne;var ae=r.getErrorCorrectPolynomial(P),te=o(re[G],ae.getLength()-1),le=te.mod(ae);ye[G]=new Array(ae.getLength()-1);for(var ce=0;ce<ye[G].length;ce+=1){var Te=ce+le.getLength()-ye[G].length;ye[G][ce]=Te>=0?le.getAt(Te):0}}for(var _e=0,ce=0;ce<H.length;ce+=1)_e+=H[ce].totalCount;for(var I=new Array(_e),T=0,ce=0;ce<Y;ce+=1)for(var G=0;G<H.length;G+=1)ce<re[G].length&&(I[T]=re[G][ce],T+=1);for(var ce=0;ce<Z;ce+=1)for(var G=0;G<H.length;G+=1)ce<ye[G].length&&(I[T]=ye[G][ce],T+=1);return I},Fe=function(B,H,N){for(var Y=a.getRSBlocks(B,H),Z=l(),re=0;re<N.length;re+=1){var ye=N[re];Z.put(ye.getMode(),4),Z.put(ye.getLength(),r.getLengthInBits(ye.getMode(),B)),ye.write(Z)}for(var G=0,re=0;re<Y.length;re+=1)G+=Y[re].dataCount;if(Z.getLengthInBits()>G*8)throw"code length overflow. ("+Z.getLengthInBits()+">"+G*8+")";for(Z.getLengthInBits()+4<=G*8&&Z.put(0,4);Z.getLengthInBits()%8!=0;)Z.putBit(!1);for(;!(Z.getLengthInBits()>=G*8||(Z.put(v,8),Z.getLengthInBits()>=G*8));)Z.put(A,8);return Se(Z,Y)};L.addData=function(B,H){H=H||"Byte";var N=null;switch(H){case"Numeric":N=c(B);break;case"Alphanumeric":N=h(B);break;case"Byte":N=f(B);break;case"Kanji":N=d(B);break;default:throw"mode:"+H}w.push(N),x=null},L.isDark=function(B,H){if(B<0||_<=B||H<0||_<=H)throw B+","+H;return E[B][H]},L.getModuleCount=function(){return _},L.make=function(){if(b<1){for(var B=1;B<40;B++){for(var H=a.getRSBlocks(B,R),N=l(),Y=0;Y<w.length;Y++){var Z=w[Y];N.put(Z.getMode(),4),N.put(Z.getLength(),r.getLengthInBits(Z.getMode(),B)),Z.write(N)}for(var re=0,Y=0;Y<H.length;Y++)re+=H[Y].dataCount;if(N.getLengthInBits()<=re*8)break}b=B}F(!1,q())},L.createTableTag=function(B,H){B=B||2,H=typeof H=="undefined"?B*4:H;var N="";N+='<table style="',N+=" border-width: 0px; border-style: none;",N+=" border-collapse: collapse;",N+=" padding: 0px; margin: "+H+"px;",N+='">',N+="<tbody>";for(var Y=0;Y<L.getModuleCount();Y+=1){N+="<tr>";for(var Z=0;Z<L.getModuleCount();Z+=1)N+='<td style="',N+=" border-width: 0px; border-style: none;",N+=" border-collapse: collapse;",N+=" padding: 0px; margin: 0px;",N+=" width: "+B+"px;",N+=" height: "+B+"px;",N+=" background-color: ",N+=L.isDark(Y,Z)?"#000000":"#ffffff",N+=";",N+='"/>';N+="</tr>"}return N+="</tbody>",N+="</table>",N},L.createSvgTag=function(B,H,N,Y){var Z={};typeof arguments[0]=="object"&&(Z=arguments[0],B=Z.cellSize,H=Z.margin,N=Z.alt,Y=Z.title),B=B||2,H=typeof H=="undefined"?B*4:H,N=typeof N=="string"?{text:N}:N||{},N.text=N.text||null,N.id=N.text?N.id||"qrcode-description":null,Y=typeof Y=="string"?{text:Y}:Y||{},Y.text=Y.text||null,Y.id=Y.text?Y.id||"qrcode-title":null;var re=L.getModuleCount()*B+H*2,ye,G,ne,P,ce="",ae;for(ae="l"+B+",0 0,"+B+" -"+B+",0 0,-"+B+"z ",ce+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',ce+=Z.scalable?"":' width="'+re+'px" height="'+re+'px"',ce+=' viewBox="0 0 '+re+" "+re+'" ',ce+=' preserveAspectRatio="xMinYMin meet"',ce+=Y.text||N.text?' role="img" aria-labelledby="'+Le([Y.id,N.id].join(" ").trim())+'"':"",ce+=">",ce+=Y.text?'<title id="'+Le(Y.id)+'">'+Le(Y.text)+"</title>":"",ce+=N.text?'<description id="'+Le(N.id)+'">'+Le(N.text)+"</description>":"",ce+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',ce+='<path d="',ne=0;ne<L.getModuleCount();ne+=1)for(P=ne*B+H,ye=0;ye<L.getModuleCount();ye+=1)L.isDark(ne,ye)&&(G=ye*B+H,ce+="M"+G+","+P+ae);return ce+='" stroke="transparent" fill="black"/>',ce+="</svg>",ce},L.createDataURL=function(B,H){B=B||2,H=typeof H=="undefined"?B*4:H;var N=L.getModuleCount()*B+H*2,Y=H,Z=N-H;return p(N,N,function(re,ye){if(Y<=re&&re<Z&&Y<=ye&&ye<Z){var G=Math.floor((re-Y)/B),ne=Math.floor((ye-Y)/B);return L.isDark(ne,G)?0:1}else return 1})},L.createImgTag=function(B,H,N){B=B||2,H=typeof H=="undefined"?B*4:H;var Y=L.getModuleCount()*B+H*2,Z="";return Z+="<img",Z+=' src="',Z+=L.createDataURL(B,H),Z+='"',Z+=' width="',Z+=Y,Z+='"',Z+=' height="',Z+=Y,Z+='"',N&&(Z+=' alt="',Z+=Le(N),Z+='"'),Z+="/>",Z};var Le=function(B){for(var H="",N=0;N<B.length;N+=1){var Y=B.charAt(N);switch(Y){case"<":H+="&lt;";break;case">":H+="&gt;";break;case"&":H+="&amp;";break;case'"':H+="&quot;";break;default:H+=Y;break}}return H},ee=function(B){var H=1;B=typeof B=="undefined"?H*2:B;var N=L.getModuleCount()*H+B*2,Y=B,Z=N-B,re,ye,G,ne,P,ce={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},ae={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},te="";for(re=0;re<N;re+=2){for(G=Math.floor((re-Y)/H),ne=Math.floor((re+1-Y)/H),ye=0;ye<N;ye+=1)P="\u2588",Y<=ye&&ye<Z&&Y<=re&&re<Z&&L.isDark(G,Math.floor((ye-Y)/H))&&(P=" "),Y<=ye&&ye<Z&&Y<=re+1&&re+1<Z&&L.isDark(ne,Math.floor((ye-Y)/H))?P+=" ":P+="\u2588",te+=B<1&&re+1>=Z?ae[P]:ce[P];te+=`
`}return N%2&&B>0?te.substring(0,te.length-N-1)+Array(N+1).join("\u2580"):te.substring(0,te.length-1)};return L.createASCII=function(B,H){if(B=B||1,B<2)return ee(H);B-=1,H=typeof H=="undefined"?B*2:H;var N=L.getModuleCount()*B+H*2,Y=H,Z=N-H,re,ye,G,ne,P=Array(B+1).join("\u2588\u2588"),ce=Array(B+1).join("  "),ae="",te="";for(re=0;re<N;re+=1){for(G=Math.floor((re-Y)/B),te="",ye=0;ye<N;ye+=1)ne=1,Y<=ye&&ye<Z&&Y<=re&&re<Z&&L.isDark(G,Math.floor((ye-Y)/B))&&(ne=0),te+=ne?P:ce;for(G=0;G<B;G+=1)ae+=te+`
`}return ae.substring(0,ae.length-1)},L.renderTo2dContext=function(B,H){H=H||2;for(var N=L.getModuleCount(),Y=0;Y<N;Y++)for(var Z=0;Z<N;Z++)B.fillStyle=L.isDark(Y,Z)?"black":"white",B.fillRect(Y*H,Z*H,H,H)},L};i.stringToBytesFuncs={default:function(S){for(var y=[],v=0;v<S.length;v+=1){var A=S.charCodeAt(v);y.push(A&255)}return y}},i.stringToBytes=i.stringToBytesFuncs.default,i.createStringToBytes=function(S,y){var v=function(){for(var b=M(S),R=function(){var W=b.read();if(W==-1)throw"eof";return W},E=0,_={};;){var x=b.read();if(x==-1)break;var w=R(),L=R(),F=R(),U=String.fromCharCode(x<<8|w),q=L<<8|F;_[U]=q,E+=1}if(E!=y)throw E+" != "+y;return _}(),A=63;return function(b){for(var R=[],E=0;E<b.length;E+=1){var _=b.charCodeAt(E);if(_<128)R.push(_);else{var x=v[b.charAt(E)];typeof x=="number"?(x&255)==x?R.push(x):(R.push(x>>>8),R.push(x&255)):R.push(A)}}return R}};var e={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},t={L:1,M:0,Q:3,H:2},n={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},r=function(){var S=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],y=1335,v=7973,A=21522,b={},R=function(E){for(var _=0;E!=0;)_+=1,E>>>=1;return _};return b.getBCHTypeInfo=function(E){for(var _=E<<10;R(_)-R(y)>=0;)_^=y<<R(_)-R(y);return(E<<10|_)^A},b.getBCHTypeNumber=function(E){for(var _=E<<12;R(_)-R(v)>=0;)_^=v<<R(_)-R(v);return E<<12|_},b.getPatternPosition=function(E){return S[E-1]},b.getMaskFunction=function(E){switch(E){case n.PATTERN000:return function(_,x){return(_+x)%2==0};case n.PATTERN001:return function(_,x){return _%2==0};case n.PATTERN010:return function(_,x){return x%3==0};case n.PATTERN011:return function(_,x){return(_+x)%3==0};case n.PATTERN100:return function(_,x){return(Math.floor(_/2)+Math.floor(x/3))%2==0};case n.PATTERN101:return function(_,x){return _*x%2+_*x%3==0};case n.PATTERN110:return function(_,x){return(_*x%2+_*x%3)%2==0};case n.PATTERN111:return function(_,x){return(_*x%3+(_+x)%2)%2==0};default:throw"bad maskPattern:"+E}},b.getErrorCorrectPolynomial=function(E){for(var _=o([1],0),x=0;x<E;x+=1)_=_.multiply(o([1,s.gexp(x)],0));return _},b.getLengthInBits=function(E,_){if(1<=_&&_<10)switch(E){case e.MODE_NUMBER:return 10;case e.MODE_ALPHA_NUM:return 9;case e.MODE_8BIT_BYTE:return 8;case e.MODE_KANJI:return 8;default:throw"mode:"+E}else if(_<27)switch(E){case e.MODE_NUMBER:return 12;case e.MODE_ALPHA_NUM:return 11;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 10;default:throw"mode:"+E}else if(_<41)switch(E){case e.MODE_NUMBER:return 14;case e.MODE_ALPHA_NUM:return 13;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 12;default:throw"mode:"+E}else throw"type:"+_},b.getLostPoint=function(E){for(var _=E.getModuleCount(),x=0,w=0;w<_;w+=1)for(var L=0;L<_;L+=1){for(var F=0,U=E.isDark(w,L),q=-1;q<=1;q+=1)if(!(w+q<0||_<=w+q))for(var W=-1;W<=1;W+=1)L+W<0||_<=L+W||q==0&&W==0||U==E.isDark(w+q,L+W)&&(F+=1);F>5&&(x+=3+F-5)}for(var w=0;w<_-1;w+=1)for(var L=0;L<_-1;L+=1){var j=0;E.isDark(w,L)&&(j+=1),E.isDark(w+1,L)&&(j+=1),E.isDark(w,L+1)&&(j+=1),E.isDark(w+1,L+1)&&(j+=1),(j==0||j==4)&&(x+=3)}for(var w=0;w<_;w+=1)for(var L=0;L<_-6;L+=1)E.isDark(w,L)&&!E.isDark(w,L+1)&&E.isDark(w,L+2)&&E.isDark(w,L+3)&&E.isDark(w,L+4)&&!E.isDark(w,L+5)&&E.isDark(w,L+6)&&(x+=40);for(var L=0;L<_;L+=1)for(var w=0;w<_-6;w+=1)E.isDark(w,L)&&!E.isDark(w+1,L)&&E.isDark(w+2,L)&&E.isDark(w+3,L)&&E.isDark(w+4,L)&&!E.isDark(w+5,L)&&E.isDark(w+6,L)&&(x+=40);for(var z=0,L=0;L<_;L+=1)for(var w=0;w<_;w+=1)E.isDark(w,L)&&(z+=1);var fe=Math.abs(100*z/_/_-50)/5;return x+=fe*10,x},b}(),s=function(){for(var S=new Array(256),y=new Array(256),v=0;v<8;v+=1)S[v]=1<<v;for(var v=8;v<256;v+=1)S[v]=S[v-4]^S[v-5]^S[v-6]^S[v-8];for(var v=0;v<255;v+=1)y[S[v]]=v;var A={};return A.glog=function(b){if(b<1)throw"glog("+b+")";return y[b]},A.gexp=function(b){for(;b<0;)b+=255;for(;b>=256;)b-=255;return S[b]},A}();function o(S,y){if(typeof S.length=="undefined")throw S.length+"/"+y;var v=function(){for(var b=0;b<S.length&&S[b]==0;)b+=1;for(var R=new Array(S.length-b+y),E=0;E<S.length-b;E+=1)R[E]=S[E+b];return R}(),A={};return A.getAt=function(b){return v[b]},A.getLength=function(){return v.length},A.multiply=function(b){for(var R=new Array(A.getLength()+b.getLength()-1),E=0;E<A.getLength();E+=1)for(var _=0;_<b.getLength();_+=1)R[E+_]^=s.gexp(s.glog(A.getAt(E))+s.glog(b.getAt(_)));return o(R,0)},A.mod=function(b){if(A.getLength()-b.getLength()<0)return A;for(var R=s.glog(A.getAt(0))-s.glog(b.getAt(0)),E=new Array(A.getLength()),_=0;_<A.getLength();_+=1)E[_]=A.getAt(_);for(var _=0;_<b.getLength();_+=1)E[_]^=s.gexp(s.glog(b.getAt(_))+R);return o(E,0).mod(b)},A}var a=function(){var S=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],y=function(b,R){var E={};return E.totalCount=b,E.dataCount=R,E},v={},A=function(b,R){switch(R){case t.L:return S[(b-1)*4+0];case t.M:return S[(b-1)*4+1];case t.Q:return S[(b-1)*4+2];case t.H:return S[(b-1)*4+3];default:return}};return v.getRSBlocks=function(b,R){var E=A(b,R);if(typeof E=="undefined")throw"bad rs block @ typeNumber:"+b+"/errorCorrectionLevel:"+R;for(var _=E.length/3,x=[],w=0;w<_;w+=1)for(var L=E[w*3+0],F=E[w*3+1],U=E[w*3+2],q=0;q<L;q+=1)x.push(y(F,U));return x},v}(),l=function(){var S=[],y=0,v={};return v.getBuffer=function(){return S},v.getAt=function(A){var b=Math.floor(A/8);return(S[b]>>>7-A%8&1)==1},v.put=function(A,b){for(var R=0;R<b;R+=1)v.putBit((A>>>b-R-1&1)==1)},v.getLengthInBits=function(){return y},v.putBit=function(A){var b=Math.floor(y/8);S.length<=b&&S.push(0),A&&(S[b]|=128>>>y%8),y+=1},v},c=function(S){var y=e.MODE_NUMBER,v=S,A={};A.getMode=function(){return y},A.getLength=function(E){return v.length},A.write=function(E){for(var _=v,x=0;x+2<_.length;)E.put(b(_.substring(x,x+3)),10),x+=3;x<_.length&&(_.length-x==1?E.put(b(_.substring(x,x+1)),4):_.length-x==2&&E.put(b(_.substring(x,x+2)),7))};var b=function(E){for(var _=0,x=0;x<E.length;x+=1)_=_*10+R(E.charAt(x));return _},R=function(E){if("0"<=E&&E<="9")return E.charCodeAt(0)-48;throw"illegal char :"+E};return A},h=function(S){var y=e.MODE_ALPHA_NUM,v=S,A={};A.getMode=function(){return y},A.getLength=function(R){return v.length},A.write=function(R){for(var E=v,_=0;_+1<E.length;)R.put(b(E.charAt(_))*45+b(E.charAt(_+1)),11),_+=2;_<E.length&&R.put(b(E.charAt(_)),6)};var b=function(R){if("0"<=R&&R<="9")return R.charCodeAt(0)-48;if("A"<=R&&R<="Z")return R.charCodeAt(0)-65+10;switch(R){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+R}};return A},f=function(S){var y=e.MODE_8BIT_BYTE,v=S,A=i.stringToBytes(S),b={};return b.getMode=function(){return y},b.getLength=function(R){return A.length},b.write=function(R){for(var E=0;E<A.length;E+=1)R.put(A[E],8)},b},d=function(S){var y=e.MODE_KANJI,v=S,A=i.stringToBytesFuncs.SJIS;if(!A)throw"sjis not supported.";(function(E,_){var x=A(E);if(x.length!=2||(x[0]<<8|x[1])!=_)throw"sjis not supported."})("\u53CB",38726);var b=A(S),R={};return R.getMode=function(){return y},R.getLength=function(E){return~~(b.length/2)},R.write=function(E){for(var _=b,x=0;x+1<_.length;){var w=(255&_[x])<<8|255&_[x+1];if(33088<=w&&w<=40956)w-=33088;else if(57408<=w&&w<=60351)w-=49472;else throw"illegal char at "+(x+1)+"/"+w;w=(w>>>8&255)*192+(w&255),E.put(w,13),x+=2}if(x<_.length)throw"illegal char at "+(x+1)},R},m=function(){var S=[],y={};return y.writeByte=function(v){S.push(v&255)},y.writeShort=function(v){y.writeByte(v),y.writeByte(v>>>8)},y.writeBytes=function(v,A,b){A=A||0,b=b||v.length;for(var R=0;R<b;R+=1)y.writeByte(v[R+A])},y.writeString=function(v){for(var A=0;A<v.length;A+=1)y.writeByte(v.charCodeAt(A))},y.toByteArray=function(){return S},y.toString=function(){var v="";v+="[";for(var A=0;A<S.length;A+=1)A>0&&(v+=","),v+=S[A];return v+="]",v},y},g=function(){var S=0,y=0,v=0,A="",b={},R=function(_){A+=String.fromCharCode(E(_&63))},E=function(_){if(!(_<0)){if(_<26)return 65+_;if(_<52)return 97+(_-26);if(_<62)return 48+(_-52);if(_==62)return 43;if(_==63)return 47}throw"n:"+_};return b.writeByte=function(_){for(S=S<<8|_&255,y+=8,v+=1;y>=6;)R(S>>>y-6),y-=6},b.flush=function(){if(y>0&&(R(S<<6-y),S=0,y=0),v%3!=0)for(var _=3-v%3,x=0;x<_;x+=1)A+="="},b.toString=function(){return A},b},M=function(S){var y=S,v=0,A=0,b=0,R={};R.read=function(){for(;b<8;){if(v>=y.length){if(b==0)return-1;throw"unexpected end of file./"+b}var _=y.charAt(v);if(v+=1,_=="=")return b=0,-1;if(_.match(/^\s$/))continue;A=A<<6|E(_.charCodeAt(0)),b+=6}var x=A>>>b-8&255;return b-=8,x};var E=function(_){if(65<=_&&_<=90)return _-65;if(97<=_&&_<=122)return _-97+26;if(48<=_&&_<=57)return _-48+52;if(_==43)return 62;if(_==47)return 63;throw"c:"+_};return R},u=function(S,y){var v=S,A=y,b=new Array(S*y),R={};R.setPixel=function(w,L,F){b[L*v+w]=F},R.write=function(w){w.writeString("GIF87a"),w.writeShort(v),w.writeShort(A),w.writeByte(128),w.writeByte(0),w.writeByte(0),w.writeByte(0),w.writeByte(0),w.writeByte(0),w.writeByte(255),w.writeByte(255),w.writeByte(255),w.writeString(","),w.writeShort(0),w.writeShort(0),w.writeShort(v),w.writeShort(A),w.writeByte(0);var L=2,F=_(L);w.writeByte(L);for(var U=0;F.length-U>255;)w.writeByte(255),w.writeBytes(F,U,255),U+=255;w.writeByte(F.length-U),w.writeBytes(F,U,F.length-U),w.writeByte(0),w.writeString(";")};var E=function(w){var L=w,F=0,U=0,q={};return q.write=function(W,j){if(W>>>j)throw"length over";for(;F+j>=8;)L.writeByte(255&(W<<F|U)),j-=8-F,W>>>=8-F,U=0,F=0;U=W<<F|U,F=F+j},q.flush=function(){F>0&&L.writeByte(U)},q},_=function(w){for(var L=1<<w,F=(1<<w)+1,U=w+1,q=x(),W=0;W<L;W+=1)q.add(String.fromCharCode(W));q.add(String.fromCharCode(L)),q.add(String.fromCharCode(F));var j=m(),z=E(j);z.write(L,U);var fe=0,ve=String.fromCharCode(b[fe]);for(fe+=1;fe<b.length;){var Se=String.fromCharCode(b[fe]);fe+=1,q.contains(ve+Se)?ve=ve+Se:(z.write(q.indexOf(ve),U),q.size()<4095&&(q.size()==1<<U&&(U+=1),q.add(ve+Se)),ve=Se)}return z.write(q.indexOf(ve),U),z.write(F,U),z.flush(),j.toByteArray()},x=function(){var w={},L=0,F={};return F.add=function(U){if(F.contains(U))throw"dup key:"+U;w[U]=L,L+=1},F.size=function(){return L},F.indexOf=function(U){return w[U]},F.contains=function(U){return typeof w[U]!="undefined"},F};return R},p=function(S,y,v){for(var A=u(S,y),b=0;b<y;b+=1)for(var R=0;R<S;R+=1)A.setPixel(R,b,v(R,b));var E=m();A.write(E);for(var _=g(),x=E.toByteArray(),w=0;w<x.length;w+=1)_.writeByte(x[w]);return _.flush(),"data:image/gif;base64,"+_};return i}();(function(){Ed.stringToBytesFuncs["UTF-8"]=function(i){function e(t){for(var n=[],r=0;r<t.length;r++){var s=t.charCodeAt(r);s<128?n.push(s):s<2048?n.push(192|s>>6,128|s&63):s<55296||s>=57344?n.push(224|s>>12,128|s>>6&63,128|s&63):(r++,s=65536+((s&1023)<<10|t.charCodeAt(r)&1023),n.push(240|s>>18,128|s>>12&63,128|s>>6&63,128|s&63))}return n}return e(i)}})();(function(i){typeof define=="function"&&define.amd?define([],i):typeof wd=="object"&&(Td.exports=i())})(function(){return Ed})});var Ba="172";var hf=0,nh=1,uf=2;var ih=1,Oa=2,qn=3,li=0,Ft=1,kt=2,zn=0,$i=1,fi=2,rh=3,sh=4,ka=5,Bn=100,ff=101,df=102,pf=103,mf=104,za=200,es=201,gf=202,vf=203,ha=204,ua=205,_f=206,xf=207,yf=208,Mf=209,Sf=210,bf=211,Ef=212,wf=213,Tf=214,Ha=0,Ga=1,Va=2,Ki=3,Wa=4,Xa=5,qa=6,Ya=7,oh=0,Af=1,Rf=2,di=0,Za=1,Ja=2,$a=3,ts=4,Cf=5,Ka=6,Qa=7;var ah=300,lr=301,cr=302,ja=303,el=304,io=306,Ti=1e3,wi=1001,fa=1002,wn=1003,Pf=1004;var ro=1005;var On=1006,tl=1007;var Li=1008;var Yn=1009,lh=1010,ch=1011,ns=1012,nl=1013,Di=1014,Zn=1015,en=1016,il=1017,rl=1018,hr=1020,hh=35902,uh=1021,fh=1022,Cn=1023,dh=1024,ph=1025,Ji=1026,Qi=1027,mh=1028,sl=1029,gh=1030,ol=1031;var al=1033,so=33776,oo=33777,ao=33778,lo=33779,ll=35840,cl=35841,hl=35842,ul=35843,fl=36196,dl=37492,pl=37496,ml=37808,gl=37809,vl=37810,_l=37811,xl=37812,yl=37813,Ml=37814,Sl=37815,bl=37816,El=37817,wl=37818,Tl=37819,Al=37820,Rl=37821,co=36492,Cl=36494,Pl=36495,vh=36283,Il=36284,Ll=36285,Dl=36286;var As=2300,da=2301,ca=2302,Vc=2400,Wc=2401,Xc=2402;var If=3200,Lf=3201;var _h=0,Df=1,pi="",Ot="srgb",ji="srgb-linear",Rs="linear",ht="srgb";var Zi=7680;var qc=519,Uf=512,Nf=513,Ff=514,xh=515,Bf=516,Of=517,kf=518,zf=519,Yc=35044;var yh="300 es",Wn=2e3,Cs=2001,ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Du=1234567,bs=Math.PI/180,er=180/Math.PI;function ur(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function Mh(i,e){return(i%e+e)%e}function lm(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function cm(i,e,t){return i!==e?(t-i)/(e-i):0}function Es(i,e,t){return(1-t)*i+t*e}function hm(i,e,t,n){return Es(i,e,1-Math.exp(-t*n))}function um(i,e=1){return e-Math.abs(Mh(i,e*2)-e)}function fm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function dm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function pm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function mm(i,e){return i+Math.random()*(e-i)}function gm(i){return i*(.5-Math.random())}function vm(i){i!==void 0&&(Du=i);let e=Du+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _m(i){return i*bs}function xm(i){return i*er}function ym(i){return(i&i-1)===0&&i!==0}function Mm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Sm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function bm(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),h=o((e+n)/2),f=s((e-n)/2),d=o((e-n)/2),m=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*h,l*f,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*m,a*c);break;case"YXY":i.set(l*m,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*m,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Xr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function on(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Rt={DEG2RAD:bs,RAD2DEG:er,generateUUID:ur,clamp:je,euclideanModulo:Mh,mapLinear:lm,inverseLerp:cm,lerp:Es,damp:hm,pingpong:um,smoothstep:fm,smootherstep:dm,randInt:pm,randFloat:mm,randFloatSpread:gm,seededRandom:vm,degToRad:_m,radToDeg:xm,isPowerOfTwo:ym,ceilPowerOfTwo:Mm,floorPowerOfTwo:Sm,setQuaternionFromProperEuler:bm,normalize:on,denormalize:Xr},me=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ze=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],m=n[5],g=n[8],M=r[0],u=r[3],p=r[6],S=r[1],y=r[4],v=r[7],A=r[2],b=r[5],R=r[8];return s[0]=o*M+a*S+l*A,s[3]=o*u+a*y+l*b,s[6]=o*p+a*v+l*R,s[1]=c*M+h*S+f*A,s[4]=c*u+h*y+f*b,s[7]=c*p+h*v+f*R,s[2]=d*M+m*S+g*A,s[5]=d*u+m*y+g*b,s[8]=d*p+m*v+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,d=a*l-h*s,m=c*s-o*l,g=t*f+n*d+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/g;return e[0]=f*M,e[1]=(r*c-h*n)*M,e[2]=(a*n-r*o)*M,e[3]=d*M,e[4]=(h*t-r*l)*M,e[5]=(r*s-a*t)*M,e[6]=m*M,e[7]=(n*l-c*t)*M,e[8]=(o*t-n*s)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(_c.makeScale(e,t)),this}rotate(e){return this.premultiply(_c.makeRotation(-e)),this}translate(e,t){return this.premultiply(_c.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_c=new Ze;function Sh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ps(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hf(){let i=Ps("canvas");return i.style.display="block",i}var Uu={};function fr(i){i in Uu||(Uu[i]=!0,console.warn(i))}function Gf(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Vf(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Wf(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Nu=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fu=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Em(){let i={enabled:!0,workingColorSpace:ji,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ht&&(r.r=oi(r.r),r.g=oi(r.g),r.b=oi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ht&&(r.r=Yr(r.r),r.g=Yr(r.g),r.b=Yr(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===pi?Rs:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ji]:{primaries:e,whitePoint:n,transfer:Rs,toXYZ:Nu,fromXYZ:Fu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:Nu,fromXYZ:Fu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),i}var it=Em();function oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Yr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Dr,pa=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Dr===void 0&&(Dr=Ps("canvas")),Dr.width=e.width,Dr.height=e.height;let n=Dr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Dr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Ps("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=oi(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(oi(t[n]/255)*255):t[n]=oi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wm=0,Is=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=ur(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(xc(r[o].image)):s.push(xc(r[o]))}else s=xc(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function xc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?pa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Tm=0,hn=class i extends ci{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=wi,r=wi,s=On,o=Li,a=Cn,l=Yn,c=i.DEFAULT_ANISOTROPY,h=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=ur(),this.name="",this.source=new Is(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ah)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ti:e.x=e.x-Math.floor(e.x);break;case wi:e.x=e.x<0?0:1;break;case fa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ti:e.y=e.y-Math.floor(e.y);break;case wi:e.y=e.y<0?0:1;break;case fa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=ah;hn.DEFAULT_ANISOTROPY=1;var ct=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],m=l[5],g=l[9],M=l[2],u=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-M)<.01&&Math.abs(g-u)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+M)<.1&&Math.abs(g+u)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,v=(m+1)/2,A=(p+1)/2,b=(h+d)/4,R=(f+M)/4,E=(g+u)/4;return y>v&&y>A?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=b/n,s=R/n):v>A?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=b/r,s=E/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=R/s,r=E/s),this.set(n,r,s,t),this}let S=Math.sqrt((u-g)*(u-g)+(f-M)*(f-M)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(u-g)/S,this.y=(f-M)/S,this.z=(d-h)/S,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ma=class extends ci{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new hn(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new Is(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nt=class extends ma{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ls=class extends hn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=wn,this.minFilter=wn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ga=class extends hn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=wn,this.minFilter=wn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],h=n[r+2],f=n[r+3],d=s[o+0],m=s[o+1],g=s[o+2],M=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=m,e[t+2]=g,e[t+3]=M;return}if(f!==M||l!==d||c!==m||h!==g){let u=1-a,p=l*d+c*m+h*g+f*M,S=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let A=Math.sqrt(y),b=Math.atan2(A,p*S);u=Math.sin(u*b)/A,a=Math.sin(a*b)/A}let v=a*S;if(l=l*u+d*v,c=c*u+m*v,h=h*u+g*v,f=f*u+M*v,u===1-a){let A=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=A,c*=A,h*=A,f*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],h=n[r+3],f=s[o],d=s[o+1],m=s[o+2],g=s[o+3];return e[t]=a*g+h*f+l*m-c*d,e[t+1]=l*g+h*d+c*f-a*m,e[t+2]=c*g+h*m+a*d-l*f,e[t+3]=h*g-a*f-l*d-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(r/2),f=a(s/2),d=l(n/2),m=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=d*h*f+c*m*g,this._y=c*m*f-d*h*g,this._z=c*h*g+d*m*f,this._w=c*h*f-d*m*g;break;case"YXZ":this._x=d*h*f+c*m*g,this._y=c*m*f-d*h*g,this._z=c*h*g-d*m*f,this._w=c*h*f+d*m*g;break;case"ZXY":this._x=d*h*f-c*m*g,this._y=c*m*f+d*h*g,this._z=c*h*g+d*m*f,this._w=c*h*f-d*m*g;break;case"ZYX":this._x=d*h*f-c*m*g,this._y=c*m*f+d*h*g,this._z=c*h*g-d*m*f,this._w=c*h*f+d*m*g;break;case"YZX":this._x=d*h*f+c*m*g,this._y=c*m*f+d*h*g,this._z=c*h*g-d*m*f,this._w=c*h*f-d*m*g;break;case"XZY":this._x=d*h*f-c*m*g,this._y=c*m*f-d*h*g,this._z=c*h*g+d*m*f,this._w=c*h*f+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],d=n+a+f;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(s-c)*m,this._z=(o-r)*m}else if(n>a&&n>f){let m=2*Math.sqrt(1+n-a-f);this._w=(h-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+c)/m}else if(a>f){let m=2*Math.sqrt(1+a-n-f);this._w=(s-c)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+f-n-a);this._w=(o-r)/m,this._x=(s+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-r*a,this._w=o*h-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),h=2*(a*t-s*r),f=2*(s*n-o*t);return this.x=t+l*c+o*f-a*h,this.y=n+l*h+a*c-s*f,this.z=r+l*f+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yc.copy(this).projectOnVector(e),this.sub(yc)}reflect(e){return this.sub(yc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yc=new D,Bu=new Vt,Ai=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Un):Un.fromBufferAttribute(s,o),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zo.copy(n.boundingBox)),zo.applyMatrix4(e.matrixWorld),this.union(zo)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_s),Ho.subVectors(this.max,_s),Ur.subVectors(e.a,_s),Nr.subVectors(e.b,_s),Fr.subVectors(e.c,_s),_i.subVectors(Nr,Ur),xi.subVectors(Fr,Nr),Wi.subVectors(Ur,Fr);let t=[0,-_i.z,_i.y,0,-xi.z,xi.y,0,-Wi.z,Wi.y,_i.z,0,-_i.x,xi.z,0,-xi.x,Wi.z,0,-Wi.x,-_i.y,_i.x,0,-xi.y,xi.x,0,-Wi.y,Wi.x,0];return!Mc(t,Ur,Nr,Fr,Ho)||(t=[1,0,0,0,1,0,0,0,1],!Mc(t,Ur,Nr,Fr,Ho))?!1:(Go.crossVectors(_i,xi),t=[Go.x,Go.y,Go.z],Mc(t,Ur,Nr,Fr,Ho))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ti=[new D,new D,new D,new D,new D,new D,new D,new D],Un=new D,zo=new Ai,Ur=new D,Nr=new D,Fr=new D,_i=new D,xi=new D,Wi=new D,_s=new D,Ho=new D,Go=new D,Xi=new D;function Mc(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Xi.fromArray(i,s);let a=r.x*Math.abs(Xi.x)+r.y*Math.abs(Xi.y)+r.z*Math.abs(Xi.z),l=e.dot(Xi),c=t.dot(Xi),h=n.dot(Xi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Am=new Ai,xs=new D,Sc=new D,tr=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Am.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xs.subVectors(e,this.center);let t=xs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(xs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xs.copy(e.center).add(Sc)),this.expandByPoint(xs.copy(e.center).sub(Sc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ni=new D,bc=new D,Vo=new D,yi=new D,Ec=new D,Wo=new D,wc=new D,Ri=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ni.copy(this.origin).addScaledVector(this.direction,t),ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){bc.copy(e).add(t).multiplyScalar(.5),Vo.copy(t).sub(e).normalize(),yi.copy(this.origin).sub(bc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Vo),a=yi.dot(this.direction),l=-yi.dot(Vo),c=yi.lengthSq(),h=Math.abs(1-o*o),f,d,m,g;if(h>0)if(f=o*l-a,d=o*a-l,g=s*h,f>=0)if(d>=-g)if(d<=g){let M=1/h;f*=M,d*=M,m=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),m=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-s,-l),s),m=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),m=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(bc).addScaledVector(Vo,d),m}intersectSphere(e,t){ni.subVectors(e.center,this.origin);let n=ni.dot(this.direction),r=ni.dot(ni)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ni)!==null}intersectTriangle(e,t,n,r,s){Ec.subVectors(t,e),Wo.subVectors(n,e),wc.crossVectors(Ec,Wo);let o=this.direction.dot(wc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;yi.subVectors(this.origin,e);let l=a*this.direction.dot(Wo.crossVectors(yi,Wo));if(l<0)return null;let c=a*this.direction.dot(Ec.cross(yi));if(c<0||l+c>o)return null;let h=-a*yi.dot(wc);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ut=class i{constructor(e,t,n,r,s,o,a,l,c,h,f,d,m,g,M,u){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,h,f,d,m,g,M,u)}set(e,t,n,r,s,o,a,l,c,h,f,d,m,g,M,u){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=d,p[3]=m,p[7]=g,p[11]=M,p[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Br.setFromMatrixColumn(e,0).length(),s=1/Br.setFromMatrixColumn(e,1).length(),o=1/Br.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let d=o*h,m=o*f,g=a*h,M=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=m+g*c,t[5]=d-M*c,t[9]=-a*l,t[2]=M-d*c,t[6]=g+m*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,m=l*f,g=c*h,M=c*f;t[0]=d+M*a,t[4]=g*a-m,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=m*a-g,t[6]=M+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,m=l*f,g=c*h,M=c*f;t[0]=d-M*a,t[4]=-o*f,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*h,t[9]=M-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,m=o*f,g=a*h,M=a*f;t[0]=l*h,t[4]=g*c-m,t[8]=d*c+M,t[1]=l*f,t[5]=M*c+d,t[9]=m*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,m=o*c,g=a*l,M=a*c;t[0]=l*h,t[4]=M-d*f,t[8]=g*f+m,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=m*f+g,t[10]=d-M*f}else if(e.order==="XZY"){let d=o*l,m=o*c,g=a*l,M=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=d*f+M,t[5]=o*h,t[9]=m*f-g,t[2]=g*f-m,t[6]=a*h,t[10]=M*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rm,e,Cm)}lookAt(e,t,n){let r=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Mi.crossVectors(n,dn),Mi.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Mi.crossVectors(n,dn)),Mi.normalize(),Xo.crossVectors(dn,Mi),r[0]=Mi.x,r[4]=Xo.x,r[8]=dn.x,r[1]=Mi.y,r[5]=Xo.y,r[9]=dn.y,r[2]=Mi.z,r[6]=Xo.z,r[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],m=n[13],g=n[2],M=n[6],u=n[10],p=n[14],S=n[3],y=n[7],v=n[11],A=n[15],b=r[0],R=r[4],E=r[8],_=r[12],x=r[1],w=r[5],L=r[9],F=r[13],U=r[2],q=r[6],W=r[10],j=r[14],z=r[3],fe=r[7],ve=r[11],Se=r[15];return s[0]=o*b+a*x+l*U+c*z,s[4]=o*R+a*w+l*q+c*fe,s[8]=o*E+a*L+l*W+c*ve,s[12]=o*_+a*F+l*j+c*Se,s[1]=h*b+f*x+d*U+m*z,s[5]=h*R+f*w+d*q+m*fe,s[9]=h*E+f*L+d*W+m*ve,s[13]=h*_+f*F+d*j+m*Se,s[2]=g*b+M*x+u*U+p*z,s[6]=g*R+M*w+u*q+p*fe,s[10]=g*E+M*L+u*W+p*ve,s[14]=g*_+M*F+u*j+p*Se,s[3]=S*b+y*x+v*U+A*z,s[7]=S*R+y*w+v*q+A*fe,s[11]=S*E+y*L+v*W+A*ve,s[15]=S*_+y*F+v*j+A*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],m=e[14],g=e[3],M=e[7],u=e[11],p=e[15];return g*(+s*l*f-r*c*f-s*a*d+n*c*d+r*a*m-n*l*m)+M*(+t*l*m-t*c*d+s*o*d-r*o*m+r*c*h-s*l*h)+u*(+t*c*f-t*a*m-s*o*f+n*o*m+s*a*h-n*c*h)+p*(-r*a*h-t*l*f+t*a*d+r*o*f-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],m=e[11],g=e[12],M=e[13],u=e[14],p=e[15],S=f*u*c-M*d*c+M*l*m-a*u*m-f*l*p+a*d*p,y=g*d*c-h*u*c-g*l*m+o*u*m+h*l*p-o*d*p,v=h*M*c-g*f*c+g*a*m-o*M*m-h*a*p+o*f*p,A=g*f*l-h*M*l-g*a*d+o*M*d+h*a*u-o*f*u,b=t*S+n*y+r*v+s*A;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/b;return e[0]=S*R,e[1]=(M*d*s-f*u*s-M*r*m+n*u*m+f*r*p-n*d*p)*R,e[2]=(a*u*s-M*l*s+M*r*c-n*u*c-a*r*p+n*l*p)*R,e[3]=(f*l*s-a*d*s-f*r*c+n*d*c+a*r*m-n*l*m)*R,e[4]=y*R,e[5]=(h*u*s-g*d*s+g*r*m-t*u*m-h*r*p+t*d*p)*R,e[6]=(g*l*s-o*u*s-g*r*c+t*u*c+o*r*p-t*l*p)*R,e[7]=(o*d*s-h*l*s+h*r*c-t*d*c-o*r*m+t*l*m)*R,e[8]=v*R,e[9]=(g*f*s-h*M*s-g*n*m+t*M*m+h*n*p-t*f*p)*R,e[10]=(o*M*s-g*a*s+g*n*c-t*M*c-o*n*p+t*a*p)*R,e[11]=(h*a*s-o*f*s-h*n*c+t*f*c+o*n*m-t*a*m)*R,e[12]=A*R,e[13]=(h*M*r-g*f*r+g*n*d-t*M*d-h*n*u+t*f*u)*R,e[14]=(g*a*r-o*M*r-g*n*l+t*M*l+o*n*u-t*a*u)*R,e[15]=(o*f*r-h*a*r+h*n*l-t*f*l-o*n*d+t*a*d)*R,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+n,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,f=a+a,d=s*c,m=s*h,g=s*f,M=o*h,u=o*f,p=a*f,S=l*c,y=l*h,v=l*f,A=n.x,b=n.y,R=n.z;return r[0]=(1-(M+p))*A,r[1]=(m+v)*A,r[2]=(g-y)*A,r[3]=0,r[4]=(m-v)*b,r[5]=(1-(d+p))*b,r[6]=(u+S)*b,r[7]=0,r[8]=(g+y)*R,r[9]=(u-S)*R,r[10]=(1-(d+M))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Br.set(r[0],r[1],r[2]).length(),o=Br.set(r[4],r[5],r[6]).length(),a=Br.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Nn.copy(this);let c=1/s,h=1/o,f=1/a;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=f,Nn.elements[9]*=f,Nn.elements[10]*=f,t.setFromRotationMatrix(Nn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Wn){let l=this.elements,c=2*s/(t-e),h=2*s/(n-r),f=(t+e)/(t-e),d=(n+r)/(n-r),m,g;if(a===Wn)m=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Cs)m=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Wn){let l=this.elements,c=1/(t-e),h=1/(n-r),f=1/(o-s),d=(t+e)*c,m=(n+r)*h,g,M;if(a===Wn)g=(o+s)*f,M=-2*f;else if(a===Cs)g=s*f,M=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=M,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Br=new D,Nn=new ut,Rm=new D(0,0,0),Cm=new D(1,1,1),Mi=new D,Xo=new D,dn=new D,Ou=new ut,ku=new Vt,Kt=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],f=r[2],d=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ou.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ou,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ku.setFromEuler(this),this.setFromQuaternion(ku,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kt.DEFAULT_ORDER="XYZ";var Zr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Pm=0,zu=new D,Or=new Vt,ii=new ut,qo=new D,ys=new D,Im=new D,Lm=new Vt,Hu=new D(1,0,0),Gu=new D(0,1,0),Vu=new D(0,0,1),Wu={type:"added"},Dm={type:"removed"},kr={type:"childadded",child:null},Tc={type:"childremoved",child:null},Wt=class i extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new Kt,n=new Vt,r=new D(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ut},normalMatrix:{value:new Ze}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.multiply(Or),this}rotateOnWorldAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.premultiply(Or),this}rotateX(e){return this.rotateOnAxis(Hu,e)}rotateY(e){return this.rotateOnAxis(Gu,e)}rotateZ(e){return this.rotateOnAxis(Vu,e)}translateOnAxis(e,t){return zu.copy(e).applyQuaternion(this.quaternion),this.position.add(zu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hu,e)}translateY(e){return this.translateOnAxis(Gu,e)}translateZ(e){return this.translateOnAxis(Vu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qo.copy(e):qo.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(ys,qo,this.up):ii.lookAt(qo,ys,this.up),this.quaternion.setFromRotationMatrix(ii),r&&(ii.extractRotation(r.matrixWorld),Or.setFromRotationMatrix(ii),this.quaternion.premultiply(Or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wu),kr.child=e,this.dispatchEvent(kr),kr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dm),Tc.child=e,this.dispatchEvent(Tc),Tc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wu),kr.child=e,this.dispatchEvent(kr),kr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,e,Im),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,Lm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),d=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Wt.DEFAULT_UP=new D(0,1,0);Wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fn=new D,ri=new D,Ac=new D,si=new D,zr=new D,Hr=new D,Xu=new D,Rc=new D,Cc=new D,Pc=new D,Ic=new ct,Lc=new ct,Dc=new ct,Ei=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Fn.subVectors(e,t),r.cross(Fn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Fn.subVectors(r,t),ri.subVectors(n,t),Ac.subVectors(e,t);let o=Fn.dot(Fn),a=Fn.dot(ri),l=Fn.dot(Ac),c=ri.dot(ri),h=ri.dot(Ac),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,m=(c*l-a*h)*d,g=(o*h-a*l)*d;return s.set(1-m-g,g,m)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,si.x),l.addScaledVector(o,si.y),l.addScaledVector(a,si.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return Ic.setScalar(0),Lc.setScalar(0),Dc.setScalar(0),Ic.fromBufferAttribute(e,t),Lc.fromBufferAttribute(e,n),Dc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Ic,s.x),o.addScaledVector(Lc,s.y),o.addScaledVector(Dc,s.z),o}static isFrontFacing(e,t,n,r){return Fn.subVectors(n,t),ri.subVectors(e,t),Fn.cross(ri).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Fn.cross(ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;zr.subVectors(r,n),Hr.subVectors(s,n),Rc.subVectors(e,n);let l=zr.dot(Rc),c=Hr.dot(Rc);if(l<=0&&c<=0)return t.copy(n);Cc.subVectors(e,r);let h=zr.dot(Cc),f=Hr.dot(Cc);if(h>=0&&f<=h)return t.copy(r);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(zr,o);Pc.subVectors(e,s);let m=zr.dot(Pc),g=Hr.dot(Pc);if(g>=0&&m<=g)return t.copy(s);let M=m*c-l*g;if(M<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Hr,a);let u=h*g-m*f;if(u<=0&&f-h>=0&&m-g>=0)return Xu.subVectors(s,r),a=(f-h)/(f-h+(m-g)),t.copy(r).addScaledVector(Xu,a);let p=1/(u+M+d);return o=M*p,a=d*p,t.copy(n).addScaledVector(zr,o).addScaledVector(Hr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},Yo={h:0,s:0,l:0};function Uc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=it.workingColorSpace){if(e=Mh(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Uc(o,s,e+1/3),this.g=Uc(o,s,e),this.b=Uc(o,s,e-1/3)}return it.toWorkingColorSpace(this,r),this}setStyle(e,t=Ot){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){let n=Xf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=oi(e.r),this.g=oi(e.g),this.b=oi(e.b),this}copyLinearToSRGB(e){return this.r=Yr(e.r),this.g=Yr(e.g),this.b=Yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return it.fromWorkingColorSpace($t.copy(this),e),Math.round(je($t.r*255,0,255))*65536+Math.round(je($t.g*255,0,255))*256+Math.round(je($t.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.fromWorkingColorSpace($t.copy(this),t);let n=$t.r,r=$t.g,s=$t.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.fromWorkingColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=Ot){it.fromWorkingColorSpace($t.copy(this),e);let t=$t.r,n=$t.g,r=$t.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(Yo);let n=Es(Si.h,Yo.h,t),r=Es(Si.s,Yo.s,t),s=Es(Si.l,Yo.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new Ue;Ue.NAMES=Xf;var Um=0,Xn=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=ur(),this.name="",this.type="Material",this.blending=$i,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ha,this.blendDst=ua,this.blendEquation=Bn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zi,this.stencilZFail=Zi,this.stencilZPass=Zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$i&&(n.blending=this.blending),this.side!==li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ha&&(n.blendSrc=this.blendSrc),this.blendDst!==ua&&(n.blendDst=this.blendDst),this.blendEquation!==Bn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ki&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Xt=class extends Xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kt,this.combine=oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Dt=new D,Zo=new me,_t=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Yc,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Zo.fromBufferAttribute(this,t),Zo.applyMatrix3(e),this.setXY(t,Zo.x,Zo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Xr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=on(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Xr(t,this.array)),t}setX(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Xr(t,this.array)),t}setY(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Xr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Xr(t,this.array)),t}setW(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),n=on(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),n=on(n,this.array),r=on(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),n=on(n,this.array),r=on(r,this.array),s=on(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Yc&&(e.usage=this.usage),e}};var Ds=class extends _t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Us=class extends _t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var et=class extends _t{constructor(e,t,n){super(new Float32Array(e),t,n)}},Nm=0,En=new ut,Nc=new Wt,Gr=new D,pn=new Ai,Ms=new Ai,Gt=new D,xt=class i extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sh(e)?Us:Ds)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ze().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,n){return En.makeTranslation(e,t,n),this.applyMatrix4(En),this}scale(e,t,n){return En.makeScale(e,t,n),this.applyMatrix4(En),this}lookAt(e){return Nc.lookAt(e),Nc.updateMatrix(),this.applyMatrix4(Nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gr).negate(),this.translate(Gr.x,Gr.y,Gr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new et(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];pn.setFromBufferAttribute(s),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ms.setFromBufferAttribute(a),this.morphTargetsRelative?(Gt.addVectors(pn.min,Ms.min),pn.expandByPoint(Gt),Gt.addVectors(pn.max,Ms.max),pn.expandByPoint(Gt)):(pn.expandByPoint(Ms.min),pn.expandByPoint(Ms.max))}pn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Gt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Gt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Gt.fromBufferAttribute(a,c),l&&(Gr.fromBufferAttribute(e,c),Gt.add(Gr)),r=Math.max(r,n.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _t(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<n.count;E++)a[E]=new D,l[E]=new D;let c=new D,h=new D,f=new D,d=new me,m=new me,g=new me,M=new D,u=new D;function p(E,_,x){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,_),f.fromBufferAttribute(n,x),d.fromBufferAttribute(s,E),m.fromBufferAttribute(s,_),g.fromBufferAttribute(s,x),h.sub(c),f.sub(c),m.sub(d),g.sub(d);let w=1/(m.x*g.y-g.x*m.y);isFinite(w)&&(M.copy(h).multiplyScalar(g.y).addScaledVector(f,-m.y).multiplyScalar(w),u.copy(f).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(w),a[E].add(M),a[_].add(M),a[x].add(M),l[E].add(u),l[_].add(u),l[x].add(u))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let E=0,_=S.length;E<_;++E){let x=S[E],w=x.start,L=x.count;for(let F=w,U=w+L;F<U;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let y=new D,v=new D,A=new D,b=new D;function R(E){A.fromBufferAttribute(r,E),b.copy(A);let _=a[E];y.copy(_),y.sub(A.multiplyScalar(A.dot(_))).normalize(),v.crossVectors(b,_);let w=v.dot(l[E])<0?-1:1;o.setXYZW(E,y.x,y.y,y.z,w)}for(let E=0,_=S.length;E<_;++E){let x=S[E],w=x.start,L=x.count;for(let F=w,U=w+L;F<U;F+=3)R(e.getX(F+0)),R(e.getX(F+1)),R(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let r=new D,s=new D,o=new D,a=new D,l=new D,c=new D,h=new D,f=new D;if(e)for(let d=0,m=e.count;d<m;d+=3){let g=e.getX(d+0),M=e.getX(d+1),u=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,M),o.fromBufferAttribute(t,u),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,u),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(u,c.x,c.y,c.z)}else for(let d=0,m=t.count;d<m;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),m=0,g=0;for(let M=0,u=l.length;M<u;M++){a.isInterleavedBufferAttribute?m=l[M]*a.data.stride+a.offset:m=l[M]*h;for(let p=0;p<h;p++)d[g++]=c[m++]}return new _t(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],m=e(d,n);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let m=c[f];h.push(m.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],f=s[c];for(let d=0,m=f.length;d<m;d++)h.push(f[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qu=new ut,qi=new Ri,Jo=new tr,Yu=new D,$o=new D,Ko=new D,Qo=new D,Fc=new D,jo=new D,Zu=new D,ea=new D,Je=class extends Wt{constructor(e=new xt,t=new Xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){jo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],f=s[l];h!==0&&(Fc.fromBufferAttribute(f,e),o?jo.addScaledVector(Fc,h):jo.addScaledVector(Fc.sub(t),h))}t.add(jo)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(s),qi.copy(e.ray).recast(e.near),!(Jo.containsPoint(qi.origin)===!1&&(qi.intersectSphere(Jo,Yu)===null||qi.origin.distanceToSquared(Yu)>(e.far-e.near)**2))&&(qu.copy(s).invert(),qi.copy(e.ray).applyMatrix4(qu),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,qi)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,d=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,M=d.length;g<M;g++){let u=d[g],p=o[u.materialIndex],S=Math.max(u.start,m.start),y=Math.min(a.count,Math.min(u.start+u.count,m.start+m.count));for(let v=S,A=y;v<A;v+=3){let b=a.getX(v),R=a.getX(v+1),E=a.getX(v+2);r=ta(this,p,e,n,c,h,f,b,R,E),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=u.materialIndex,t.push(r))}}else{let g=Math.max(0,m.start),M=Math.min(a.count,m.start+m.count);for(let u=g,p=M;u<p;u+=3){let S=a.getX(u),y=a.getX(u+1),v=a.getX(u+2);r=ta(this,o,e,n,c,h,f,S,y,v),r&&(r.faceIndex=Math.floor(u/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,M=d.length;g<M;g++){let u=d[g],p=o[u.materialIndex],S=Math.max(u.start,m.start),y=Math.min(l.count,Math.min(u.start+u.count,m.start+m.count));for(let v=S,A=y;v<A;v+=3){let b=v,R=v+1,E=v+2;r=ta(this,p,e,n,c,h,f,b,R,E),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=u.materialIndex,t.push(r))}}else{let g=Math.max(0,m.start),M=Math.min(l.count,m.start+m.count);for(let u=g,p=M;u<p;u+=3){let S=u,y=u+1,v=u+2;r=ta(this,o,e,n,c,h,f,S,y,v),r&&(r.faceIndex=Math.floor(u/3),t.push(r))}}}};function Fm(i,e,t,n,r,s,o,a){let l;if(e.side===Ft?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===li,a),l===null)return null;ea.copy(a),ea.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ea);return c<t.near||c>t.far?null:{distance:c,point:ea.clone(),object:i}}function ta(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,$o),i.getVertexPosition(l,Ko),i.getVertexPosition(c,Qo);let h=Fm(i,e,t,n,$o,Ko,Qo,Zu);if(h){let f=new D;Ei.getBarycoord(Zu,$o,Ko,Qo,f),r&&(h.uv=Ei.getInterpolatedAttribute(r,a,l,c,f,new me)),s&&(h.uv1=Ei.getInterpolatedAttribute(s,a,l,c,f,new me)),o&&(h.normal=Ei.getInterpolatedAttribute(o,a,l,c,f,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new D,materialIndex:0};Ei.getNormal($o,Ko,Qo,d.normal),h.face=d,h.barycoord=f}return h}var Tn=class i extends xt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,m=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(f,2));function g(M,u,p,S,y,v,A,b,R,E,_){let x=v/R,w=A/E,L=v/2,F=A/2,U=b/2,q=R+1,W=E+1,j=0,z=0,fe=new D;for(let ve=0;ve<W;ve++){let Se=ve*w-F;for(let Fe=0;Fe<q;Fe++){let Le=Fe*x-L;fe[M]=Le*S,fe[u]=Se*y,fe[p]=U,c.push(fe.x,fe.y,fe.z),fe[M]=0,fe[u]=0,fe[p]=b>0?1:-1,h.push(fe.x,fe.y,fe.z),f.push(Fe/R),f.push(1-ve/E),j+=1}}for(let ve=0;ve<E;ve++)for(let Se=0;Se<R;Se++){let Fe=d+Se+q*ve,Le=d+Se+q*(ve+1),ee=d+(Se+1)+q*(ve+1),B=d+(Se+1)+q*ve;l.push(Fe,Le,B),l.push(Le,ee,B),z+=6}a.addGroup(m,z,_),m+=z,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function dr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function tn(i){let e={};for(let t=0;t<i.length;t++){let n=dr(i[t]);for(let r in n)e[r]=n[r]}return e}function Bm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function bh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var Hn={clone:dr,merge:tn},Om=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,km=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mt=class extends Xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Om,this.fragmentShader=km,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=dr(e.uniforms),this.uniformsGroups=Bm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ns=class extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=Wn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},bi=new D,Ju=new me,$u=new me,Ut=class extends Ns{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=er*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return er*2*Math.atan(Math.tan(bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bi.x,bi.y).multiplyScalar(-e/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-e/bi.z)}getViewSize(e,t){return this.getViewBounds(e,Ju,$u),t.subVectors($u,Ju)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bs*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Vr=-90,Wr=1,va=class extends Wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ut(Vr,Wr,e,t);r.layers=this.layers,this.add(r);let s=new Ut(Vr,Wr,e,t);s.layers=this.layers,this.add(s);let o=new Ut(Vr,Wr,e,t);o.layers=this.layers,this.add(o);let a=new Ut(Vr,Wr,e,t);a.layers=this.layers,this.add(a);let l=new Ut(Vr,Wr,e,t);l.layers=this.layers,this.add(l);let c=new Ut(Vr,Wr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Cs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(f,d,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Fs=class extends hn{constructor(e,t,n,r,s,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:lr,super(e,t,n,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_a=class extends Nt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Fs(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:On}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Tn(5,5,5),s=new mt({name:"CubemapFromEquirect",uniforms:dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ft,blending:zn});s.uniforms.tEquirect.value=t;let o=new Je(r,s),a=t.minFilter;return t.minFilter===Li&&(t.minFilter=On),new va(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}};var Jr=class extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kt,this.environmentIntensity=1,this.environmentRotation=new Kt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Bc=new D,zm=new D,Hm=new Ze,an=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Bc.subVectors(n,t).cross(zm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Bc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hm.getNormalMatrix(e),r=this.coplanarPoint(Bc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Yi=new tr,na=new D,$r=class{constructor(e=new an,t=new an,n=new an,r=new an,s=new an,o=new an){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wn){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],h=r[5],f=r[6],d=r[7],m=r[8],g=r[9],M=r[10],u=r[11],p=r[12],S=r[13],y=r[14],v=r[15];if(n[0].setComponents(l-s,d-c,u-m,v-p).normalize(),n[1].setComponents(l+s,d+c,u+m,v+p).normalize(),n[2].setComponents(l+o,d+h,u+g,v+S).normalize(),n[3].setComponents(l-o,d-h,u-g,v-S).normalize(),n[4].setComponents(l-a,d-f,u-M,v-y).normalize(),t===Wn)n[5].setComponents(l+a,d+f,u+M,v+y).normalize();else if(t===Cs)n[5].setComponents(a,f,M,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(e){return Yi.center.set(0,0,0),Yi.radius=.7071067811865476,Yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(na.x=r.normal.x>0?e.max.x:e.min.x,na.y=r.normal.y>0?e.max.y:e.min.y,na.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(na)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var xa=class extends Xn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ku=new ut,Zc=new Ri,ia=new tr,ra=new D,hi=class extends Wt{constructor(e=new xt,t=new xa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(r),ia.radius+=s,e.ray.intersectsSphere(ia)===!1)return;Ku.copy(r).invert(),Zc.copy(e.ray).applyMatrix4(Ku);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let g=d,M=m;g<M;g++){let u=c.getX(g);ra.fromBufferAttribute(f,u),Qu(ra,u,l,r,e,t,this)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let g=d,M=m;g<M;g++)ra.fromBufferAttribute(f,g),Qu(ra,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Qu(i,e,t,n,r,s,o){let a=Zc.distanceSqToPoint(i);if(a<t){let l=new D;Zc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var yt=class extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var kn=class extends hn{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bs=class extends hn{constructor(e,t,n,r,s,o,a,l,c,h=Ji){if(h!==Ji&&h!==Qi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ji&&(n=Di),n===void 0&&h===Qi&&(n=hr),super(null,r,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:wn,this.minFilter=l!==void 0?l:wn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let h=n[r],d=n[r+1]-h,m=(o-h)/d;return(r+m)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new me:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new D,r=[],s=[],o=[],a=new D,l=new ut;for(let m=0;m<=e;m++){let g=m/e;r[m]=this.getTangentAt(g,new D)}s[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(r[m-1],r[m]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(je(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(l.makeRotationAxis(a,g))}o[m].crossVectors(r[m],s[m])}if(t===!0){let m=Math.acos(je(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(m=-m);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],m*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Kr=class extends mn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new me){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,m=c-this.aY;l=d*h-m*f+this.aX,c=d*f+m*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ya=class extends Kr{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Eh(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,f){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,m=(a-o)/h-(l-o)/(h+f)+(l-a)/f;d*=h,m*=h,r(o,a,d,m)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var sa=new D,Oc=new Eh,kc=new Eh,zc=new Eh,nr=class extends mn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new D){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(sa.subVectors(r[0],r[1]).add(r[0]),c=sa);let f=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(sa.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=sa),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),m),M=Math.pow(f.distanceToSquared(d),m),u=Math.pow(d.distanceToSquared(h),m);M<1e-4&&(M=1),g<1e-4&&(g=M),u<1e-4&&(u=M),Oc.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,g,M,u),kc.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,g,M,u),zc.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,g,M,u)}else this.curveType==="catmullrom"&&(Oc.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),kc.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),zc.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(Oc.calc(l),kc.calc(l),zc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ju(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function Gm(i,e){let t=1-i;return t*t*e}function Vm(i,e){return 2*(1-i)*i*e}function Wm(i,e){return i*i*e}function ws(i,e,t,n){return Gm(i,e)+Vm(i,t)+Wm(i,n)}function Xm(i,e){let t=1-i;return t*t*t*e}function qm(i,e){let t=1-i;return 3*t*t*i*e}function Ym(i,e){return 3*(1-i)*i*i*e}function Zm(i,e){return i*i*i*e}function Ts(i,e,t,n,r){return Xm(i,e)+qm(i,t)+Ym(i,n)+Zm(i,r)}var Os=class extends mn{constructor(e=new me,t=new me,n=new me,r=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new me){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ts(e,r.x,s.x,o.x,a.x),Ts(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ma=class extends mn{constructor(e=new D,t=new D,n=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new D){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ts(e,r.x,s.x,o.x,a.x),Ts(e,r.y,s.y,o.y,a.y),Ts(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ks=class extends mn{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends mn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zs=class extends mn{constructor(e=new me,t=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new me){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(ws(e,r.x,s.x,o.x),ws(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hs=class extends mn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(ws(e,r.x,s.x,o.x),ws(e,r.y,s.y,o.y),ws(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gs=class extends mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(ju(a,l.x,c.x,h.x,f.x),ju(a,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new me().fromArray(r))}return this}},ba=Object.freeze({__proto__:null,ArcCurve:ya,CatmullRomCurve3:nr,CubicBezierCurve:Os,CubicBezierCurve3:Ma,EllipseCurve:Kr,LineCurve:ks,LineCurve3:Sa,QuadraticBezierCurve:zs,QuadraticBezierCurve3:Hs,SplineCurve:Gs}),Ea=class extends mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ba[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new ba[r.type]().fromJSON(r))}return this}},ir=class extends Ea{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ks(this.currentPoint.clone(),new me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new zs(this.currentPoint.clone(),new me(e,t),new me(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new Os(this.currentPoint.clone(),new me(e,t),new me(n,r),new me(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Gs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){let c=new Kr(e,t,n,r,s,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Ci=class i extends xt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new D,h=new me;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let m=n+f/t*r;c.x=e*Math.cos(m),c.y=e*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new et(o,3)),this.setAttribute("normal",new et(a,3)),this.setAttribute("uv",new et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Pt=class i extends xt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],f=[],d=[],m=[],g=0,M=[],u=n/2,p=0;S(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new et(f,3)),this.setAttribute("normal",new et(d,3)),this.setAttribute("uv",new et(m,2));function S(){let v=new D,A=new D,b=0,R=(t-e)/n;for(let E=0;E<=s;E++){let _=[],x=E/s,w=x*(t-e)+e;for(let L=0;L<=r;L++){let F=L/r,U=F*l+a,q=Math.sin(U),W=Math.cos(U);A.x=w*q,A.y=-x*n+u,A.z=w*W,f.push(A.x,A.y,A.z),v.set(q,R,W).normalize(),d.push(v.x,v.y,v.z),m.push(F,1-x),_.push(g++)}M.push(_)}for(let E=0;E<r;E++)for(let _=0;_<s;_++){let x=M[_][E],w=M[_+1][E],L=M[_+1][E+1],F=M[_][E+1];(e>0||_!==0)&&(h.push(x,w,F),b+=3),(t>0||_!==s-1)&&(h.push(w,L,F),b+=3)}c.addGroup(p,b,0),p+=b}function y(v){let A=g,b=new me,R=new D,E=0,_=v===!0?e:t,x=v===!0?1:-1;for(let L=1;L<=r;L++)f.push(0,u*x,0),d.push(0,x,0),m.push(.5,.5),g++;let w=g;for(let L=0;L<=r;L++){let U=L/r*l+a,q=Math.cos(U),W=Math.sin(U);R.x=_*W,R.y=u*x,R.z=_*q,f.push(R.x,R.y,R.z),d.push(0,x,0),b.x=q*.5+.5,b.y=W*.5*x+.5,m.push(b.x,b.y),g++}for(let L=0;L<r;L++){let F=A+L,U=w+L;v===!0?h.push(U,U+1,F):h.push(U+1,U,F),E+=3}c.addGroup(p,E,v===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Vs=class i extends Pt{constructor(e=1,t=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var An=class extends ir{constructor(e){super(e),this.uuid=ur(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new ir().fromJSON(r))}return this}},Jm={triangulate:function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=qf(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c,h,f,d,m;if(n&&(s=e0(i,e,s,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let g=t;g<r;g+=t)f=i[g],d=i[g+1],f<a&&(a=f),d<l&&(l=d),f>c&&(c=f),d>h&&(h=d);m=Math.max(c-a,h-l),m=m!==0?32767/m:0}return Ws(s,o,t,a,l,m,0),o}};function qf(i,e,t,n,r){let s,o;if(r===u0(i,e,t,n)>0)for(s=e;s<t;s+=n)o=ef(s,i[s],i[s+1],o);else for(s=t-n;s>=e;s-=n)o=ef(s,i[s],i[s+1],o);return o&&Ul(o,o.next)&&(qs(o),o=o.next),o}function rr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ul(t,t.next)||At(t.prev,t,t.next)===0)){if(qs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ws(i,e,t,n,r,s,o){if(!i)return;!o&&s&&s0(i,n,r,s);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,s?Km(i,n,r,s):$m(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),qs(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Qm(rr(i),e,t),Ws(i,e,t,n,r,s,2)):o===2&&jm(i,e,t,n,r,s):Ws(rr(i),e,t,n,r,s,1);break}}}function $m(i){let e=i.prev,t=i,n=i.next;if(At(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=r<s?r<o?r:o:s<o?s:o,f=a<l?a<c?a:c:l<c?l:c,d=r>s?r>o?r:o:s>o?s:o,m=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=f&&g.y<=m&&qr(r,a,s,l,o,c,g.x,g.y)&&At(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Km(i,e,t,n){let r=i.prev,s=i,o=i.next;if(At(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,h=r.y,f=s.y,d=o.y,m=a<l?a<c?a:c:l<c?l:c,g=h<f?h<d?h:d:f<d?f:d,M=a>l?a>c?a:c:l>c?l:c,u=h>f?h>d?h:d:f>d?f:d,p=Jc(m,g,e,t,n),S=Jc(M,u,e,t,n),y=i.prevZ,v=i.nextZ;for(;y&&y.z>=p&&v&&v.z<=S;){if(y.x>=m&&y.x<=M&&y.y>=g&&y.y<=u&&y!==r&&y!==o&&qr(a,h,l,f,c,d,y.x,y.y)&&At(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=m&&v.x<=M&&v.y>=g&&v.y<=u&&v!==r&&v!==o&&qr(a,h,l,f,c,d,v.x,v.y)&&At(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=p;){if(y.x>=m&&y.x<=M&&y.y>=g&&y.y<=u&&y!==r&&y!==o&&qr(a,h,l,f,c,d,y.x,y.y)&&At(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=S;){if(v.x>=m&&v.x<=M&&v.y>=g&&v.y<=u&&v!==r&&v!==o&&qr(a,h,l,f,c,d,v.x,v.y)&&At(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Qm(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!Ul(r,s)&&Yf(r,n,n.next,s)&&Xs(r,s)&&Xs(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),qs(n),qs(n.next),n=i=s),n=n.next}while(n!==i);return rr(n)}function jm(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&l0(o,a)){let l=Zf(o,a);o=rr(o,o.next),l=rr(l,l.next),Ws(o,e,t,n,r,s,0),Ws(l,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function e0(i,e,t,n){let r=[],s,o,a,l,c;for(s=0,o=e.length;s<o;s++)a=e[s]*n,l=s<o-1?e[s+1]*n:i.length,c=qf(i,a,l,n,!1),c===c.next&&(c.steiner=!0),r.push(a0(c));for(r.sort(t0),s=0;s<r.length;s++)t=n0(r[s],t);return t}function t0(i,e){return i.x-e.x}function n0(i,e){let t=i0(i,e);if(!t)return e;let n=Zf(t,i);return rr(n,n.next),rr(t,t.next)}function i0(i,e){let t=e,n=-1/0,r,s=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=s&&d>n&&(n=d,r=t.x<t.next.x?t:t.next,d===s))return r}t=t.next}while(t!==e);if(!r)return null;let a=r,l=r.x,c=r.y,h=1/0,f;t=r;do s>=t.x&&t.x>=l&&s!==t.x&&qr(o<c?s:n,o,l,c,o<c?n:s,o,t.x,t.y)&&(f=Math.abs(o-t.y)/(s-t.x),Xs(t,i)&&(f<h||f===h&&(t.x>r.x||t.x===r.x&&r0(r,t)))&&(r=t,h=f)),t=t.next;while(t!==a);return r}function r0(i,e){return At(i.prev,i,e.prev)<0&&At(e.next,i,i.next)<0}function s0(i,e,t,n){let r=i;do r.z===0&&(r.z=Jc(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,o0(r)}function o0(i){let e,t,n,r,s,o,a,l,c=1;do{for(t=i,i=null,s=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(r=t,t=t.nextZ,a--):(r=n,n=n.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=n}s.nextZ=null,c*=2}while(o>1);return i}function Jc(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function a0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function qr(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function l0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!c0(i,e)&&(Xs(i,e)&&Xs(e,i)&&h0(i,e)&&(At(i.prev,i,e.prev)||At(i,e.prev,e))||Ul(i,e)&&At(i.prev,i,i.next)>0&&At(e.prev,e,e.next)>0)}function At(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ul(i,e){return i.x===e.x&&i.y===e.y}function Yf(i,e,t,n){let r=aa(At(i,e,t)),s=aa(At(i,e,n)),o=aa(At(t,n,i)),a=aa(At(t,n,e));return!!(r!==s&&o!==a||r===0&&oa(i,t,e)||s===0&&oa(i,n,e)||o===0&&oa(t,i,n)||a===0&&oa(t,e,n))}function oa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function aa(i){return i>0?1:i<0?-1:0}function c0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Yf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Xs(i,e){return At(i.prev,i,i.next)<0?At(i,e,i.next)>=0&&At(i,i.prev,e)>=0:At(i,e,i.prev)<0||At(i,i.next,e)<0}function h0(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Zf(i,e){let t=new $c(i.i,i.x,i.y),n=new $c(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function ef(i,e,t,n){let r=new $c(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function qs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function $c(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function u0(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var ai=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];tf(e),nf(n,e);let o=e.length;t.forEach(tf);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,nf(n,t[l]);let a=Jm.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function tf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function nf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var sr=class i extends xt{constructor(e=new An([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new et(r,3)),this.setAttribute("uv",new et(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:m-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,u=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:f0,y,v=!1,A,b,R,E;p&&(y=p.getSpacedPoints(h),v=!0,d=!1,A=p.computeFrenetFrames(h,!1),b=new D,R=new D,E=new D),d||(u=0,m=0,g=0,M=0);let _=a.extractPoints(c),x=_.shape,w=_.holes;if(!ai.isClockWise(x)){x=x.reverse();for(let G=0,ne=w.length;G<ne;G++){let P=w[G];ai.isClockWise(P)&&(w[G]=P.reverse())}}let F=ai.triangulateShape(x,w),U=x;for(let G=0,ne=w.length;G<ne;G++){let P=w[G];x=x.concat(P)}function q(G,ne,P){return ne||console.error("THREE.ExtrudeGeometry: vec does not exist"),G.clone().addScaledVector(ne,P)}let W=x.length,j=F.length;function z(G,ne,P){let ce,ae,te,le=G.x-ne.x,Te=G.y-ne.y,_e=P.x-G.x,I=P.y-G.y,T=le*le+Te*Te,J=le*I-Te*_e;if(Math.abs(J)>Number.EPSILON){let he=Math.sqrt(T),de=Math.sqrt(_e*_e+I*I),ue=ne.x-Te/he,ke=ne.y+le/he,Ce=P.x-I/de,Ne=P.y+_e/de,tt=((Ce-ue)*I-(Ne-ke)*_e)/(le*I-Te*_e);ce=ue+le*tt-G.x,ae=ke+Te*tt-G.y;let O=ce*ce+ae*ae;if(O<=2)return new me(ce,ae);te=Math.sqrt(O/2)}else{let he=!1;le>Number.EPSILON?_e>Number.EPSILON&&(he=!0):le<-Number.EPSILON?_e<-Number.EPSILON&&(he=!0):Math.sign(Te)===Math.sign(I)&&(he=!0),he?(ce=-Te,ae=le,te=Math.sqrt(T)):(ce=le,ae=Te,te=Math.sqrt(T/2))}return new me(ce/te,ae/te)}let fe=[];for(let G=0,ne=U.length,P=ne-1,ce=G+1;G<ne;G++,P++,ce++)P===ne&&(P=0),ce===ne&&(ce=0),fe[G]=z(U[G],U[P],U[ce]);let ve=[],Se,Fe=fe.concat();for(let G=0,ne=w.length;G<ne;G++){let P=w[G];Se=[];for(let ce=0,ae=P.length,te=ae-1,le=ce+1;ce<ae;ce++,te++,le++)te===ae&&(te=0),le===ae&&(le=0),Se[ce]=z(P[ce],P[te],P[le]);ve.push(Se),Fe=Fe.concat(Se)}for(let G=0;G<u;G++){let ne=G/u,P=m*Math.cos(ne*Math.PI/2),ce=g*Math.sin(ne*Math.PI/2)+M;for(let ae=0,te=U.length;ae<te;ae++){let le=q(U[ae],fe[ae],ce);N(le.x,le.y,-P)}for(let ae=0,te=w.length;ae<te;ae++){let le=w[ae];Se=ve[ae];for(let Te=0,_e=le.length;Te<_e;Te++){let I=q(le[Te],Se[Te],ce);N(I.x,I.y,-P)}}}let Le=g+M;for(let G=0;G<W;G++){let ne=d?q(x[G],Fe[G],Le):x[G];v?(R.copy(A.normals[0]).multiplyScalar(ne.x),b.copy(A.binormals[0]).multiplyScalar(ne.y),E.copy(y[0]).add(R).add(b),N(E.x,E.y,E.z)):N(ne.x,ne.y,0)}for(let G=1;G<=h;G++)for(let ne=0;ne<W;ne++){let P=d?q(x[ne],Fe[ne],Le):x[ne];v?(R.copy(A.normals[G]).multiplyScalar(P.x),b.copy(A.binormals[G]).multiplyScalar(P.y),E.copy(y[G]).add(R).add(b),N(E.x,E.y,E.z)):N(P.x,P.y,f/h*G)}for(let G=u-1;G>=0;G--){let ne=G/u,P=m*Math.cos(ne*Math.PI/2),ce=g*Math.sin(ne*Math.PI/2)+M;for(let ae=0,te=U.length;ae<te;ae++){let le=q(U[ae],fe[ae],ce);N(le.x,le.y,f+P)}for(let ae=0,te=w.length;ae<te;ae++){let le=w[ae];Se=ve[ae];for(let Te=0,_e=le.length;Te<_e;Te++){let I=q(le[Te],Se[Te],ce);v?N(I.x,I.y+y[h-1].y,y[h-1].x+P):N(I.x,I.y,f+P)}}}ee(),B();function ee(){let G=r.length/3;if(d){let ne=0,P=W*ne;for(let ce=0;ce<j;ce++){let ae=F[ce];Y(ae[2]+P,ae[1]+P,ae[0]+P)}ne=h+u*2,P=W*ne;for(let ce=0;ce<j;ce++){let ae=F[ce];Y(ae[0]+P,ae[1]+P,ae[2]+P)}}else{for(let ne=0;ne<j;ne++){let P=F[ne];Y(P[2],P[1],P[0])}for(let ne=0;ne<j;ne++){let P=F[ne];Y(P[0]+W*h,P[1]+W*h,P[2]+W*h)}}n.addGroup(G,r.length/3-G,0)}function B(){let G=r.length/3,ne=0;H(U,ne),ne+=U.length;for(let P=0,ce=w.length;P<ce;P++){let ae=w[P];H(ae,ne),ne+=ae.length}n.addGroup(G,r.length/3-G,1)}function H(G,ne){let P=G.length;for(;--P>=0;){let ce=P,ae=P-1;ae<0&&(ae=G.length-1);for(let te=0,le=h+u*2;te<le;te++){let Te=W*te,_e=W*(te+1),I=ne+ce+Te,T=ne+ae+Te,J=ne+ae+_e,he=ne+ce+_e;Z(I,T,J,he)}}}function N(G,ne,P){l.push(G),l.push(ne),l.push(P)}function Y(G,ne,P){re(G),re(ne),re(P);let ce=r.length/3,ae=S.generateTopUV(n,r,ce-3,ce-2,ce-1);ye(ae[0]),ye(ae[1]),ye(ae[2])}function Z(G,ne,P,ce){re(G),re(ne),re(ce),re(ne),re(P),re(ce);let ae=r.length/3,te=S.generateSideWallUV(n,r,ae-6,ae-3,ae-2,ae-1);ye(te[0]),ye(te[1]),ye(te[3]),ye(te[1]),ye(te[2]),ye(te[3])}function re(G){r.push(l[G*3+0]),r.push(l[G*3+1]),r.push(l[G*3+2])}function ye(G){s.push(G.x),s.push(G.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return d0(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ba[r.type]().fromJSON(r)),new i(n,e.options)}},f0={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[r*3],h=e[r*3+1];return[new me(s,o),new me(a,l),new me(c,h)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],d=e[r*3],m=e[r*3+1],g=e[r*3+2],M=e[s*3],u=e[s*3+1],p=e[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new me(o,1-l),new me(c,1-f),new me(d,1-g),new me(M,1-p)]:[new me(a,1-l),new me(h,1-f),new me(m,1-g),new me(u,1-p)]}};function d0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Qt=class i extends xt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,h=l+1,f=e/a,d=t/l,m=[],g=[],M=[],u=[];for(let p=0;p<h;p++){let S=p*d-o;for(let y=0;y<c;y++){let v=y*f-s;g.push(v,-S,0),M.push(0,0,1),u.push(y/a),u.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){let y=S+c*p,v=S+c*(p+1),A=S+1+c*(p+1),b=S+1+c*p;m.push(y,v,b),m.push(v,A,b)}this.setIndex(m),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(M,3)),this.setAttribute("uv",new et(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Qr=class i extends xt{constructor(e=new An([new me(0,.5),new me(-.5,-.5),new me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new et(r,3)),this.setAttribute("normal",new et(s,3)),this.setAttribute("uv",new et(o,2));function c(h){let f=r.length/3,d=h.extractPoints(t),m=d.shape,g=d.holes;ai.isClockWise(m)===!1&&(m=m.reverse());for(let u=0,p=g.length;u<p;u++){let S=g[u];ai.isClockWise(S)===!0&&(g[u]=S.reverse())}let M=ai.triangulateShape(m,g);for(let u=0,p=g.length;u<p;u++){let S=g[u];m=m.concat(S)}for(let u=0,p=m.length;u<p;u++){let S=m[u];r.push(S.x,S.y,0),s.push(0,0,1),o.push(S.x,S.y)}for(let u=0,p=M.length;u<p;u++){let S=M[u],y=S[0]+f,v=S[1]+f,A=S[2]+f;n.push(y,v,A),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return p0(t,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];n.push(o)}return new i(n,e.curveSegments)}};function p0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var ft=class i extends xt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new D,d=new D,m=[],g=[],M=[],u=[];for(let p=0;p<=n;p++){let S=[],y=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let A=0;A<=t;A++){let b=A/t;f.x=-e*Math.cos(r+b*s)*Math.sin(o+y*a),f.y=e*Math.cos(o+y*a),f.z=e*Math.sin(r+b*s)*Math.sin(o+y*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),M.push(d.x,d.y,d.z),u.push(b+v,1-y),S.push(c++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){let y=h[p][S+1],v=h[p][S],A=h[p+1][S],b=h[p+1][S+1];(p!==0||o>0)&&m.push(y,v,b),(p!==n-1||l<Math.PI)&&m.push(v,A,b)}this.setIndex(m),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(M,3)),this.setAttribute("uv",new et(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var jt=class i extends xt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],h=new D,f=new D,d=new D;for(let m=0;m<=n;m++)for(let g=0;g<=r;g++){let M=g/r*s,u=m/n*Math.PI*2;f.x=(e+t*Math.cos(u))*Math.cos(M),f.y=(e+t*Math.cos(u))*Math.sin(M),f.z=t*Math.sin(u),a.push(f.x,f.y,f.z),h.x=e*Math.cos(M),h.y=e*Math.sin(M),d.subVectors(f,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/r),c.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=r;g++){let M=(r+1)*m+g-1,u=(r+1)*(m-1)+g-1,p=(r+1)*(m-1)+g,S=(r+1)*m+g;o.push(M,u,S),o.push(u,p,S)}this.setIndex(o),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(l,3)),this.setAttribute("uv",new et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ys=class i extends xt{constructor(e=new Hs(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new me,h=new D,f=[],d=[],m=[],g=[];M(),this.setIndex(g),this.setAttribute("position",new et(f,3)),this.setAttribute("normal",new et(d,3)),this.setAttribute("uv",new et(m,2));function M(){for(let y=0;y<t;y++)u(y);u(s===!1?t:0),S(),p()}function u(y){h=e.getPointAt(y/t,h);let v=o.normals[y],A=o.binormals[y];for(let b=0;b<=r;b++){let R=b/r*Math.PI*2,E=Math.sin(R),_=-Math.cos(R);l.x=_*v.x+E*A.x,l.y=_*v.y+E*A.y,l.z=_*v.z+E*A.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let v=1;v<=r;v++){let A=(r+1)*(y-1)+(v-1),b=(r+1)*y+(v-1),R=(r+1)*y+v,E=(r+1)*(y-1)+v;g.push(A,b,E),g.push(b,R,E)}}function S(){for(let y=0;y<=t;y++)for(let v=0;v<=r;v++)c.x=y/t,c.y=v/r,m.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ba[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Zs=class extends Xn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ue(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},Js=class extends mt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},at=class extends Xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_h,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ui=class extends at{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var wa=class extends Xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=If,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ta=class extends Xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function la(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function m0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var or=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Aa=class extends or{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vc,endingEnd:Vc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Wc:s=e,a=2*t-n;break;case Xc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wc:o=e,l=2*n-t;break;case Xc:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(n-t)/(r-t),M=g*g,u=M*g,p=-d*u+2*d*M-d*g,S=(1+d)*u+(-1.5-2*d)*M+(-.5+d)*g+1,y=(-1-m)*u+(1.5+m)*M+.5*g,v=m*u-m*M;for(let A=0;A!==a;++A)s[A]=p*o[h+A]+S*o[c+A]+y*o[l+A]+v*o[f+A];return s}},Ra=class extends or{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(r-t),f=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*f+o[l+d]*h;return s}},Ca=class extends or{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Rn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=la(t,this.TimeBufferType),this.values=la(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:la(e.times,Array),values:la(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Aa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case As:t=this.InterpolantFactoryMethodDiscrete;break;case da:t=this.InterpolantFactoryMethodLinear;break;case ca:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return As;case this.InterpolantFactoryMethodLinear:return da;case this.InterpolantFactoryMethodSmooth:return ca}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&m0(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ca,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(r)l=!0;else{let f=a*n,d=f-n,m=f+n;for(let g=0;g!==n;++g){let M=t[f+g];if(M!==t[d+g]||M!==t[m+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,d=o*n;for(let m=0;m!==n;++m)t[d+m]=t[f+m]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=da;var Pi=class extends Rn{constructor(e,t,n){super(e,t,n)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=As;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends Rn{};Pa.prototype.ValueTypeName="color";var Ia=class extends Rn{};Ia.prototype.ValueTypeName="number";var La=class extends or{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let h=c+a;c!==h;c+=4)Vt.slerpFlat(s,0,o,c-a,o,c,l);return s}},$s=class extends Rn{InterpolantFactoryMethodLinear(e){return new La(this.times,this.values,this.getValueSize(),e)}};$s.prototype.ValueTypeName="quaternion";$s.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends Rn{constructor(e,t,n){super(e,t,n)}};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=As;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends Rn{};Da.prototype.ValueTypeName="vector";var Ua=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let m=c[f],g=c[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},Jf=new Ua,Na=class{constructor(e){this.manager=e!==void 0?e:Jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Na.DEFAULT_MATERIAL_NAME="__DEFAULT";var jr=class extends Wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Hc=new ut,rf=new D,sf=new D,Ks=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $r,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;rf.setFromMatrixPosition(e.matrixWorld),t.position.copy(rf),sf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sf),t.updateMatrixWorld(),Hc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Hc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Kc=class extends Ks{constructor(){super(new Ut(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=er*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Qs=class extends jr{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Kc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},of=new ut,Ss=new D,Gc=new D,Qc=class extends Ks{constructor(){super(new Ut(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new me(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Ss.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ss),Gc.copy(n.position),Gc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Gc),n.updateMatrixWorld(),r.makeTranslation(-Ss.x,-Ss.y,-Ss.z),of.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(of)}},js=class extends jr{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Qc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ar=class extends Ns{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},jc=class extends Ks{constructor(){super(new ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},eo=class extends jr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new jc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Fa=class extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},to=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=af(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=af();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function af(){return performance.now()}var wh="\\[\\]\\.:\\/",g0=new RegExp("["+wh+"]","g"),Th="[^"+wh+"]",v0="[^"+wh.replace("\\.","")+"]",_0=/((?:WC+[\/:])*)/.source.replace("WC",Th),x0=/(WCOD+)?/.source.replace("WCOD",v0),y0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Th),M0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Th),S0=new RegExp("^"+_0+x0+y0+M0+"$"),b0=["material","materials","bones","map"],eh=class{constructor(e,t,n){let r=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(g0,"")}static parseTrackName(e){let t=S0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);b0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=eh;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var N1=new Float32Array(1);var lf=new ut,no=class{constructor(e,t,n=0,r=1/0){this.ray=new Ri(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Zr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return lf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lf),this}intersectObject(e,t=!0,n=[]){return th(e,this,n,t),n.sort(cf),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)th(e[r],this,n,t);return n.sort(cf),n}};function cf(i,e){return i.distance-e.distance}function th(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)th(s[o],e,t,!0)}}function Ah(i,e,t,n){let r=E0(n);switch(t){case uh:return i*e;case dh:return i*e;case ph:return i*e*2;case mh:return i*e/r.components*r.byteLength;case sl:return i*e/r.components*r.byteLength;case gh:return i*e*2/r.components*r.byteLength;case ol:return i*e*2/r.components*r.byteLength;case fh:return i*e*3/r.components*r.byteLength;case Cn:return i*e*4/r.components*r.byteLength;case al:return i*e*4/r.components*r.byteLength;case so:case oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ao:case lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cl:case ul:return Math.max(i,16)*Math.max(e,8)/4;case ll:case hl:return Math.max(i,8)*Math.max(e,8)/2;case fl:case dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case vl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case _l:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case yl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case bl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case El:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case wl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Al:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case co:case Cl:case Pl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case vh:case Il:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ll:case Dl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function E0(i){switch(i){case Yn:case lh:return{byteLength:1,components:1};case ns:case ch:case en:return{byteLength:2,components:1};case il:case rl:return{byteLength:2,components:4};case Di:case nl:case Zn:return{byteLength:4,components:1};case hh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ba}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ba);function xd(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function w0(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<f.length;m++){let g=f[d],M=f[m];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++d,f[d]=M)}f.length=d+1;for(let m=0,g=f.length;m<g;m++){let M=f[m];i.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var T0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,A0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,R0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,C0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,P0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,I0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,L0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,D0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,U0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,N0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,F0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,B0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,O0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,k0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,z0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,X0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,q0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Y0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Z0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,J0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,$0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,K0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Q0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,j0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,eg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ng="gl_FragColor = linearToOutputTexel( gl_FragColor );",ig=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,sg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,og=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ag=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,cg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,pg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,_g=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,xg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Eg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,wg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Tg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ag=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ig=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ug=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ng=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Gg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Wg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Jg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$g=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ev=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,tv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,iv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ov=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,av=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,lv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,cv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,hv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,uv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fv=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,dv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pv=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,mv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_v=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,xv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,yv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,bv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ev=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Lv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Dv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Uv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ov=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,kv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,zv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Wv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,qv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Yv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,$v=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,e_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,t_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,n_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,i_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,r_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$e={alphahash_fragment:T0,alphahash_pars_fragment:A0,alphamap_fragment:R0,alphamap_pars_fragment:C0,alphatest_fragment:P0,alphatest_pars_fragment:I0,aomap_fragment:L0,aomap_pars_fragment:D0,batching_pars_vertex:U0,batching_vertex:N0,begin_vertex:F0,beginnormal_vertex:B0,bsdfs:O0,iridescence_fragment:k0,bumpmap_pars_fragment:z0,clipping_planes_fragment:H0,clipping_planes_pars_fragment:G0,clipping_planes_pars_vertex:V0,clipping_planes_vertex:W0,color_fragment:X0,color_pars_fragment:q0,color_pars_vertex:Y0,color_vertex:Z0,common:J0,cube_uv_reflection_fragment:$0,defaultnormal_vertex:K0,displacementmap_pars_vertex:Q0,displacementmap_vertex:j0,emissivemap_fragment:eg,emissivemap_pars_fragment:tg,colorspace_fragment:ng,colorspace_pars_fragment:ig,envmap_fragment:rg,envmap_common_pars_fragment:sg,envmap_pars_fragment:og,envmap_pars_vertex:ag,envmap_physical_pars_fragment:_g,envmap_vertex:lg,fog_vertex:cg,fog_pars_vertex:hg,fog_fragment:ug,fog_pars_fragment:fg,gradientmap_pars_fragment:dg,lightmap_pars_fragment:pg,lights_lambert_fragment:mg,lights_lambert_pars_fragment:gg,lights_pars_begin:vg,lights_toon_fragment:xg,lights_toon_pars_fragment:yg,lights_phong_fragment:Mg,lights_phong_pars_fragment:Sg,lights_physical_fragment:bg,lights_physical_pars_fragment:Eg,lights_fragment_begin:wg,lights_fragment_maps:Tg,lights_fragment_end:Ag,logdepthbuf_fragment:Rg,logdepthbuf_pars_fragment:Cg,logdepthbuf_pars_vertex:Pg,logdepthbuf_vertex:Ig,map_fragment:Lg,map_pars_fragment:Dg,map_particle_fragment:Ug,map_particle_pars_fragment:Ng,metalnessmap_fragment:Fg,metalnessmap_pars_fragment:Bg,morphinstance_vertex:Og,morphcolor_vertex:kg,morphnormal_vertex:zg,morphtarget_pars_vertex:Hg,morphtarget_vertex:Gg,normal_fragment_begin:Vg,normal_fragment_maps:Wg,normal_pars_fragment:Xg,normal_pars_vertex:qg,normal_vertex:Yg,normalmap_pars_fragment:Zg,clearcoat_normal_fragment_begin:Jg,clearcoat_normal_fragment_maps:$g,clearcoat_pars_fragment:Kg,iridescence_pars_fragment:Qg,opaque_fragment:jg,packing:ev,premultiplied_alpha_fragment:tv,project_vertex:nv,dithering_fragment:iv,dithering_pars_fragment:rv,roughnessmap_fragment:sv,roughnessmap_pars_fragment:ov,shadowmap_pars_fragment:av,shadowmap_pars_vertex:lv,shadowmap_vertex:cv,shadowmask_pars_fragment:hv,skinbase_vertex:uv,skinning_pars_vertex:fv,skinning_vertex:dv,skinnormal_vertex:pv,specularmap_fragment:mv,specularmap_pars_fragment:gv,tonemapping_fragment:vv,tonemapping_pars_fragment:_v,transmission_fragment:xv,transmission_pars_fragment:yv,uv_pars_fragment:Mv,uv_pars_vertex:Sv,uv_vertex:bv,worldpos_vertex:Ev,background_vert:wv,background_frag:Tv,backgroundCube_vert:Av,backgroundCube_frag:Rv,cube_vert:Cv,cube_frag:Pv,depth_vert:Iv,depth_frag:Lv,distanceRGBA_vert:Dv,distanceRGBA_frag:Uv,equirect_vert:Nv,equirect_frag:Fv,linedashed_vert:Bv,linedashed_frag:Ov,meshbasic_vert:kv,meshbasic_frag:zv,meshlambert_vert:Hv,meshlambert_frag:Gv,meshmatcap_vert:Vv,meshmatcap_frag:Wv,meshnormal_vert:Xv,meshnormal_frag:qv,meshphong_vert:Yv,meshphong_frag:Zv,meshphysical_vert:Jv,meshphysical_frag:$v,meshtoon_vert:Kv,meshtoon_frag:Qv,points_vert:jv,points_frag:e_,shadow_vert:t_,shadow_frag:n_,sprite_vert:i_,sprite_frag:r_},Ie={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Jn={basic:{uniforms:tn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:tn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ue(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:tn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:tn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:tn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Ue(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:tn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:tn([Ie.points,Ie.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:tn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:tn([Ie.common,Ie.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:tn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:tn([Ie.sprite,Ie.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:tn([Ie.common,Ie.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:tn([Ie.lights,Ie.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Jn.physical={uniforms:tn([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var Nl={r:0,b:0,g:0},pr=new Kt,s_=new ut;function o_(i,e,t,n,r,s,o){let a=new Ue(0),l=s===!0?0:1,c,h,f=null,d=0,m=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function M(y){let v=!1,A=g(y);A===null?p(a,l):A&&A.isColor&&(p(A,1),v=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function u(y,v){let A=g(v);A&&(A.isCubeTexture||A.mapping===io)?(h===void 0&&(h=new Je(new Tn(1,1,1),new mt({name:"BackgroundCubeMaterial",uniforms:dr(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),pr.copy(v.backgroundRotation),pr.x*=-1,pr.y*=-1,pr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(pr.y*=-1,pr.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(s_.makeRotationFromEuler(pr)),h.material.toneMapped=it.getTransfer(A.colorSpace)!==ht,(f!==A||d!==A.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,f=A,d=A.version,m=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new Je(new Qt(2,2),new mt({name:"BackgroundMaterial",uniforms:dr(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=it.getTransfer(A.colorSpace)!==ht,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(f!==A||d!==A.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,f=A,d=A.version,m=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,v){y.getRGB(Nl,bh(i)),n.buffers.color.setClear(Nl.r,Nl.g,Nl.b,v,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:M,addToRenderList:u,dispose:S}}function a_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,o=!1;function a(x,w,L,F,U){let q=!1,W=f(F,L,w);s!==W&&(s=W,c(s.object)),q=m(x,F,L,U),q&&g(x,F,L,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,v(x,w,L,F),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function f(x,w,L){let F=L.wireframe===!0,U=n[x.id];U===void 0&&(U={},n[x.id]=U);let q=U[w.id];q===void 0&&(q={},U[w.id]=q);let W=q[F];return W===void 0&&(W=d(l()),q[F]=W),W}function d(x){let w=[],L=[],F=[];for(let U=0;U<t;U++)w[U]=0,L[U]=0,F[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:L,attributeDivisors:F,object:x,attributes:{},index:null}}function m(x,w,L,F){let U=s.attributes,q=w.attributes,W=0,j=L.getAttributes();for(let z in j)if(j[z].location>=0){let ve=U[z],Se=q[z];if(Se===void 0&&(z==="instanceMatrix"&&x.instanceMatrix&&(Se=x.instanceMatrix),z==="instanceColor"&&x.instanceColor&&(Se=x.instanceColor)),ve===void 0||ve.attribute!==Se||Se&&ve.data!==Se.data)return!0;W++}return s.attributesNum!==W||s.index!==F}function g(x,w,L,F){let U={},q=w.attributes,W=0,j=L.getAttributes();for(let z in j)if(j[z].location>=0){let ve=q[z];ve===void 0&&(z==="instanceMatrix"&&x.instanceMatrix&&(ve=x.instanceMatrix),z==="instanceColor"&&x.instanceColor&&(ve=x.instanceColor));let Se={};Se.attribute=ve,ve&&ve.data&&(Se.data=ve.data),U[z]=Se,W++}s.attributes=U,s.attributesNum=W,s.index=F}function M(){let x=s.newAttributes;for(let w=0,L=x.length;w<L;w++)x[w]=0}function u(x){p(x,0)}function p(x,w){let L=s.newAttributes,F=s.enabledAttributes,U=s.attributeDivisors;L[x]=1,F[x]===0&&(i.enableVertexAttribArray(x),F[x]=1),U[x]!==w&&(i.vertexAttribDivisor(x,w),U[x]=w)}function S(){let x=s.newAttributes,w=s.enabledAttributes;for(let L=0,F=w.length;L<F;L++)w[L]!==x[L]&&(i.disableVertexAttribArray(L),w[L]=0)}function y(x,w,L,F,U,q,W){W===!0?i.vertexAttribIPointer(x,w,L,U,q):i.vertexAttribPointer(x,w,L,F,U,q)}function v(x,w,L,F){M();let U=F.attributes,q=L.getAttributes(),W=w.defaultAttributeValues;for(let j in q){let z=q[j];if(z.location>=0){let fe=U[j];if(fe===void 0&&(j==="instanceMatrix"&&x.instanceMatrix&&(fe=x.instanceMatrix),j==="instanceColor"&&x.instanceColor&&(fe=x.instanceColor)),fe!==void 0){let ve=fe.normalized,Se=fe.itemSize,Fe=e.get(fe);if(Fe===void 0)continue;let Le=Fe.buffer,ee=Fe.type,B=Fe.bytesPerElement,H=ee===i.INT||ee===i.UNSIGNED_INT||fe.gpuType===nl;if(fe.isInterleavedBufferAttribute){let N=fe.data,Y=N.stride,Z=fe.offset;if(N.isInstancedInterleavedBuffer){for(let re=0;re<z.locationSize;re++)p(z.location+re,N.meshPerAttribute);x.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let re=0;re<z.locationSize;re++)u(z.location+re);i.bindBuffer(i.ARRAY_BUFFER,Le);for(let re=0;re<z.locationSize;re++)y(z.location+re,Se/z.locationSize,ee,ve,Y*B,(Z+Se/z.locationSize*re)*B,H)}else{if(fe.isInstancedBufferAttribute){for(let N=0;N<z.locationSize;N++)p(z.location+N,fe.meshPerAttribute);x.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let N=0;N<z.locationSize;N++)u(z.location+N);i.bindBuffer(i.ARRAY_BUFFER,Le);for(let N=0;N<z.locationSize;N++)y(z.location+N,Se/z.locationSize,ee,ve,Se*B,Se/z.locationSize*N*B,H)}}else if(W!==void 0){let ve=W[j];if(ve!==void 0)switch(ve.length){case 2:i.vertexAttrib2fv(z.location,ve);break;case 3:i.vertexAttrib3fv(z.location,ve);break;case 4:i.vertexAttrib4fv(z.location,ve);break;default:i.vertexAttrib1fv(z.location,ve)}}}}S()}function A(){E();for(let x in n){let w=n[x];for(let L in w){let F=w[L];for(let U in F)h(F[U].object),delete F[U];delete w[L]}delete n[x]}}function b(x){if(n[x.id]===void 0)return;let w=n[x.id];for(let L in w){let F=w[L];for(let U in F)h(F[U].object),delete F[U];delete w[L]}delete n[x.id]}function R(x){for(let w in n){let L=n[w];if(L[x.id]===void 0)continue;let F=L[x.id];for(let U in F)h(F[U].object),delete F[U];delete L[x.id]}}function E(){_(),o=!0,s!==r&&(s=r,c(s.object))}function _(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:E,resetDefaultState:_,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfProgram:R,initAttributes:M,enableAttribute:u,disableUnusedAttributes:S}}function l_(i,e,t){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),t.update(h,n,f))}function a(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let m=0;for(let g=0;g<f;g++)m+=h[g];t.update(m,n,1)}function l(c,h,f,d){if(f===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,f);let g=0;for(let M=0;M<f;M++)g+=h[M]*d[M];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function c_(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(R){return!(R!==Cn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let E=R===en&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Yn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Zn&&!E)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),u=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:u,maxAttributes:p,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:A,maxSamples:b}}function h_(i){let e=this,t=null,n=0,r=!1,s=!1,o=new an,a=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let m=f.length!==0||d||n!==0||r;return r=d,n=f.length,m},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,m){let g=f.clippingPlanes,M=f.clipIntersection,u=f.clipShadows,p=i.get(f);if(!r||g===null||g.length===0||s&&!u)s?h(null):c();else{let S=s?0:n,y=S*4,v=p.clippingState||null;l.value=v,v=h(g,d,y,m);for(let A=0;A!==y;++A)v[A]=t[A];p.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,m,g){let M=f!==null?f.length:0,u=null;if(M!==0){if(u=l.value,g!==!0||u===null){let p=m+M*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(u===null||u.length<p)&&(u=new Float32Array(p));for(let y=0,v=m;y!==M;++y,v+=4)o.copy(f[y]).applyMatrix4(S,a),o.normal.toArray(u,v),u[v+3]=o.constant}l.value=u,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,u}}function u_(i){let e=new WeakMap;function t(o,a){return a===ja?o.mapping=lr:a===el&&(o.mapping=cr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ja||a===el)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new _a(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var rs=4,$f=[.125,.215,.35,.446,.526,.582],vr=20,Rh=new ar,Kf=new Ue,Ch=null,Ph=0,Ih=0,Lh=!1,gr=(1+Math.sqrt(5))/2,is=1/gr,Qf=[new D(-gr,is,0),new D(gr,is,0),new D(-is,0,gr),new D(is,0,gr),new D(0,gr,-is),new D(0,gr,is),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],os=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Ch=this._renderer.getRenderTarget(),Ph=this._renderer.getActiveCubeFace(),Ih=this._renderer.getActiveMipmapLevel(),Lh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=td(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ed(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ch,Ph,Ih),this._renderer.xr.enabled=Lh,e.scissorTest=!1,Fl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===lr||e.mapping===cr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ch=this._renderer.getRenderTarget(),Ph=this._renderer.getActiveCubeFace(),Ih=this._renderer.getActiveMipmapLevel(),Lh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:On,minFilter:On,generateMipmaps:!1,type:en,format:Cn,colorSpace:ji,depthBuffer:!1},r=jf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jf(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=f_(s)),this._blurMaterial=d_(s,e,t)}return r}_compileMaterial(e){let t=new Je(this._lodPlanes[0],e);this._renderer.compile(t,Rh)}_sceneToCubeUV(e,t,n,r){let a=new Ut(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Kf),h.toneMapping=di,h.autoClear=!1;let m=new Xt({name:"PMREM.Background",side:Ft,depthWrite:!1,depthTest:!1}),g=new Je(new Tn,m),M=!1,u=e.background;u?u.isColor&&(m.color.copy(u),e.background=null,M=!0):(m.color.copy(Kf),M=!0);for(let p=0;p<6;p++){let S=p%3;S===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):S===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let y=this._cubeSize;Fl(r,S*y,p>2?y:0,y,y),h.setRenderTarget(r),M&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=u}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===lr||e.mapping===cr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=td()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ed());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Je(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Fl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Rh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Qf[(r-s-1)%Qf.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Je(this._lodPlanes[r],c),d=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*vr-1),M=s/g,u=isFinite(s)?1+Math.floor(h*M):vr;u>vr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${u} samples when the maximum is set to ${vr}`);let p=[],S=0;for(let R=0;R<vr;++R){let E=R/M,_=Math.exp(-E*E/2);p.push(_),R===0?S+=_:R<u&&(S+=2*_)}for(let R=0;R<p.length;R++)p[R]=p[R]/S;d.envMap.value=e.texture,d.samples.value=u,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;let v=this._sizeLods[r],A=3*v*(r>y-rs?r-y+rs:0),b=4*(this._cubeSize-v);Fl(t,A,b,3*v,2*v),l.setRenderTarget(t),l.render(f,Rh)}};function f_(i){let e=[],t=[],n=[],r=i,s=i-rs+1+$f.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-rs?l=$f[o-i+rs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,g=6,M=3,u=2,p=1,S=new Float32Array(M*g*m),y=new Float32Array(u*g*m),v=new Float32Array(p*g*m);for(let b=0;b<m;b++){let R=b%3*2/3-1,E=b>2?0:-1,_=[R,E,0,R+2/3,E,0,R+2/3,E+1,0,R,E,0,R+2/3,E+1,0,R,E+1,0];S.set(_,M*g*b),y.set(d,u*g*b);let x=[b,b,b,b,b,b];v.set(x,p*g*b)}let A=new xt;A.setAttribute("position",new _t(S,M)),A.setAttribute("uv",new _t(y,u)),A.setAttribute("faceIndex",new _t(v,p)),e.push(A),r>rs&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function jf(i,e,t){let n=new Nt(i,e,t);return n.texture.mapping=io,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fl(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function d_(i,e,t){let n=new Float32Array(vr),r=new D(0,1,0);return new mt({name:"SphericalGaussianBlur",defines:{n:vr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function ed(){return new mt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function td(){return new mt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Gh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function p_(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ja||l===el,h=l===lr||l===cr;if(c||h){let f=e.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new os(i)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let m=a.image;return c&&m&&m.height>0||h&&m&&r(m)?(t===null&&(t=new os(i)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function m_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&fr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function g_(i,e,t,n){let r={},s=new WeakMap;function o(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];let m=s.get(d);m&&(e.remove(m),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(f){let d=f.attributes;for(let m in d)e.update(d[m],i.ARRAY_BUFFER)}function c(f){let d=[],m=f.index,g=f.attributes.position,M=0;if(m!==null){let S=m.array;M=m.version;for(let y=0,v=S.length;y<v;y+=3){let A=S[y+0],b=S[y+1],R=S[y+2];d.push(A,b,b,R,R,A)}}else if(g!==void 0){let S=g.array;M=g.version;for(let y=0,v=S.length/3-1;y<v;y+=3){let A=y+0,b=y+1,R=y+2;d.push(A,b,b,R,R,A)}}else return;let u=new(Sh(d)?Us:Ds)(d,1);u.version=M;let p=s.get(f);p&&e.remove(p),s.set(f,u)}function h(f){let d=s.get(f);if(d){let m=f.index;m!==null&&d.version<m.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function v_(i,e,t){let n;function r(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,m){i.drawElements(n,m,s,d*o),t.update(m,n,1)}function c(d,m,g){g!==0&&(i.drawElementsInstanced(n,m,s,d*o,g),t.update(m,n,g))}function h(d,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,d,0,g);let u=0;for(let p=0;p<g;p++)u+=m[p];t.update(u,n,1)}function f(d,m,g,M){if(g===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<d.length;p++)c(d[p]/o,m[p],M[p]);else{u.multiDrawElementsInstancedWEBGL(n,m,0,s,d,0,M,0,g);let p=0;for(let S=0;S<g;S++)p+=m[S]*M[S];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function __(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function x_(i,e,t){let n=new WeakMap,r=new ct;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let _=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],y=0;m===!0&&(y=1),g===!0&&(y=2),M===!0&&(y=3);let v=a.attributes.position.count*y,A=1;v>e.maxTextureSize&&(A=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let b=new Float32Array(v*A*4*f),R=new Ls(b,v,A,f);R.type=Zn,R.needsUpdate=!0;let E=y*4;for(let x=0;x<f;x++){let w=u[x],L=p[x],F=S[x],U=v*A*4*x;for(let q=0;q<w.count;q++){let W=q*E;m===!0&&(r.fromBufferAttribute(w,q),b[U+W+0]=r.x,b[U+W+1]=r.y,b[U+W+2]=r.z,b[U+W+3]=0),g===!0&&(r.fromBufferAttribute(L,q),b[U+W+4]=r.x,b[U+W+5]=r.y,b[U+W+6]=r.z,b[U+W+7]=0),M===!0&&(r.fromBufferAttribute(F,q),b[U+W+8]=r.x,b[U+W+9]=r.y,b[U+W+10]=r.z,b[U+W+11]=F.itemSize===4?r.w:1)}}d={count:f,texture:R,size:new me(v,A)},n.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let M=0;M<c.length;M++)m+=c[M];let g=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function y_(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var yd=new hn,nd=new Bs(1,1),Md=new Ls,Sd=new ga,bd=new Fs,id=[],rd=[],sd=new Float32Array(16),od=new Float32Array(9),ad=new Float32Array(4);function as(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=id[r];if(s===void 0&&(s=new Float32Array(r),id[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ht(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function kl(i,e){let t=rd[e];t===void 0&&(t=new Int32Array(e),rd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function M_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function S_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2fv(this.addr,e),Ht(t,e)}}function b_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;i.uniform3fv(this.addr,e),Ht(t,e)}}function E_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4fv(this.addr,e),Ht(t,e)}}function w_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(zt(t,n))return;ad.set(n),i.uniformMatrix2fv(this.addr,!1,ad),Ht(t,n)}}function T_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(zt(t,n))return;od.set(n),i.uniformMatrix3fv(this.addr,!1,od),Ht(t,n)}}function A_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(zt(t,n))return;sd.set(n),i.uniformMatrix4fv(this.addr,!1,sd),Ht(t,n)}}function R_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function C_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2iv(this.addr,e),Ht(t,e)}}function P_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3iv(this.addr,e),Ht(t,e)}}function I_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4iv(this.addr,e),Ht(t,e)}}function L_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function D_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2uiv(this.addr,e),Ht(t,e)}}function U_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3uiv(this.addr,e),Ht(t,e)}}function N_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4uiv(this.addr,e),Ht(t,e)}}function F_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(nd.compareFunction=xh,s=nd):s=yd,t.setTexture2D(e||s,r)}function B_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Sd,r)}function O_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||bd,r)}function k_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Md,r)}function z_(i){switch(i){case 5126:return M_;case 35664:return S_;case 35665:return b_;case 35666:return E_;case 35674:return w_;case 35675:return T_;case 35676:return A_;case 5124:case 35670:return R_;case 35667:case 35671:return C_;case 35668:case 35672:return P_;case 35669:case 35673:return I_;case 5125:return L_;case 36294:return D_;case 36295:return U_;case 36296:return N_;case 35678:case 36198:case 36298:case 36306:case 35682:return F_;case 35679:case 36299:case 36307:return B_;case 35680:case 36300:case 36308:case 36293:return O_;case 36289:case 36303:case 36311:case 36292:return k_}}function H_(i,e){i.uniform1fv(this.addr,e)}function G_(i,e){let t=as(e,this.size,2);i.uniform2fv(this.addr,t)}function V_(i,e){let t=as(e,this.size,3);i.uniform3fv(this.addr,t)}function W_(i,e){let t=as(e,this.size,4);i.uniform4fv(this.addr,t)}function X_(i,e){let t=as(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function q_(i,e){let t=as(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Y_(i,e){let t=as(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Z_(i,e){i.uniform1iv(this.addr,e)}function J_(i,e){i.uniform2iv(this.addr,e)}function $_(i,e){i.uniform3iv(this.addr,e)}function K_(i,e){i.uniform4iv(this.addr,e)}function Q_(i,e){i.uniform1uiv(this.addr,e)}function j_(i,e){i.uniform2uiv(this.addr,e)}function ex(i,e){i.uniform3uiv(this.addr,e)}function tx(i,e){i.uniform4uiv(this.addr,e)}function nx(i,e,t){let n=this.cache,r=e.length,s=kl(t,r);zt(n,s)||(i.uniform1iv(this.addr,s),Ht(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||yd,s[o])}function ix(i,e,t){let n=this.cache,r=e.length,s=kl(t,r);zt(n,s)||(i.uniform1iv(this.addr,s),Ht(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Sd,s[o])}function rx(i,e,t){let n=this.cache,r=e.length,s=kl(t,r);zt(n,s)||(i.uniform1iv(this.addr,s),Ht(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||bd,s[o])}function sx(i,e,t){let n=this.cache,r=e.length,s=kl(t,r);zt(n,s)||(i.uniform1iv(this.addr,s),Ht(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Md,s[o])}function ox(i){switch(i){case 5126:return H_;case 35664:return G_;case 35665:return V_;case 35666:return W_;case 35674:return X_;case 35675:return q_;case 35676:return Y_;case 5124:case 35670:return Z_;case 35667:case 35671:return J_;case 35668:case 35672:return $_;case 35669:case 35673:return K_;case 5125:return Q_;case 36294:return j_;case 36295:return ex;case 36296:return tx;case 35678:case 36198:case 36298:case 36306:case 35682:return nx;case 35679:case 36299:case 36307:return ix;case 35680:case 36300:case 36308:case 36293:return rx;case 36289:case 36303:case 36311:case 36292:return sx}}var Uh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=z_(t.type)}},Nh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ox(t.type)}},Fh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},Dh=/(\w+)(\])?(\[|\.)?/g;function ld(i,e){i.seq.push(e),i.map[e.id]=e}function ax(i,e,t){let n=i.name,r=n.length;for(Dh.lastIndex=0;;){let s=Dh.exec(n),o=Dh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){ld(t,c===void 0?new Uh(a,i,e):new Nh(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Fh(a),ld(t,f)),t=f}}}var ss=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);ax(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function cd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var lx=37297,cx=0;function hx(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var hd=new Ze;function ux(i){it._getMatrix(hd,it.workingColorSpace,i);let e=`mat3( ${hd.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case Rs:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ud(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+hx(i.getShaderSource(e),o)}else return r}function fx(i,e){let t=ux(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function dx(i,e){let t;switch(e){case Za:t="Linear";break;case Ja:t="Reinhard";break;case $a:t="Cineon";break;case ts:t="ACESFilmic";break;case Ka:t="AgX";break;case Qa:t="Neutral";break;case Cf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Bl=new D;function px(){it.getLuminanceCoefficients(Bl);let i=Bl.x.toFixed(4),e=Bl.y.toFixed(4),t=Bl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ho).join(`
`)}function gx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function vx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ho(i){return i!==""}function fd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function dd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var _x=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bh(i){return i.replace(_x,yx)}var xx=new Map;function yx(i,e){let t=$e[e];if(t===void 0){let n=xx.get(e);if(n!==void 0)t=$e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Bh(t)}var Mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pd(i){return i.replace(Mx,Sx)}function Sx(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function md(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function bx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ih?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Oa?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===qn&&(e="SHADOWMAP_TYPE_VSM"),e}function Ex(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case lr:case cr:e="ENVMAP_TYPE_CUBE";break;case io:e="ENVMAP_TYPE_CUBE_UV";break}return e}function wx(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case cr:e="ENVMAP_MODE_REFRACTION";break}return e}function Tx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case oh:e="ENVMAP_BLENDING_MULTIPLY";break;case Af:e="ENVMAP_BLENDING_MIX";break;case Rf:e="ENVMAP_BLENDING_ADD";break}return e}function Ax(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Rx(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=bx(t),c=Ex(t),h=wx(t),f=Tx(t),d=Ax(t),m=mx(t),g=gx(s),M=r.createProgram(),u,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ho).join(`
`),u.length>0&&(u+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ho).join(`
`),p.length>0&&(p+=`
`)):(u=[md(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ho).join(`
`),p=[md(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==di?"#define TONE_MAPPING":"",t.toneMapping!==di?$e.tonemapping_pars_fragment:"",t.toneMapping!==di?dx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,fx("linearToOutputTexel",t.outputColorSpace),px(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ho).join(`
`)),o=Bh(o),o=fd(o,t),o=dd(o,t),a=Bh(a),a=fd(a,t),a=dd(a,t),o=pd(o),a=pd(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,u=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,p=["#define varying in",t.glslVersion===yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=S+u+o,v=S+p+a,A=cd(r,r.VERTEX_SHADER,y),b=cd(r,r.FRAGMENT_SHADER,v);r.attachShader(M,A),r.attachShader(M,b),t.index0AttributeName!==void 0?r.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(M,0,"position"),r.linkProgram(M);function R(w){if(i.debug.checkShaderErrors){let L=r.getProgramInfoLog(M).trim(),F=r.getShaderInfoLog(A).trim(),U=r.getShaderInfoLog(b).trim(),q=!0,W=!0;if(r.getProgramParameter(M,r.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,M,A,b);else{let j=ud(r,A,"vertex"),z=ud(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(M,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+L+`
`+j+`
`+z)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(F===""||U==="")&&(W=!1);W&&(w.diagnostics={runnable:q,programLog:L,vertexShader:{log:F,prefix:u},fragmentShader:{log:U,prefix:p}})}r.deleteShader(A),r.deleteShader(b),E=new ss(r,M),_=vx(r,M)}let E;this.getUniforms=function(){return E===void 0&&R(this),E};let _;this.getAttributes=function(){return _===void 0&&R(this),_};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=r.getProgramParameter(M,lx)),x},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cx++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=A,this.fragmentShader=b,this}var Cx=0,Oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new kh(e),t.set(e,n)),n}},kh=class{constructor(e){this.id=Cx++,this.code=e,this.usedTimes=0}};function Px(i,e,t,n,r,s,o){let a=new Zr,l=new Oh,c=new Set,h=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures,m=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(_){return c.add(_),_===0?"uv":`uv${_}`}function u(_,x,w,L,F){let U=L.fog,q=F.geometry,W=_.isMeshStandardMaterial?L.environment:null,j=(_.isMeshStandardMaterial?t:e).get(_.envMap||W),z=j&&j.mapping===io?j.image.height:null,fe=g[_.type];_.precision!==null&&(m=r.getMaxPrecision(_.precision),m!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",m,"instead."));let ve=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Se=ve!==void 0?ve.length:0,Fe=0;q.morphAttributes.position!==void 0&&(Fe=1),q.morphAttributes.normal!==void 0&&(Fe=2),q.morphAttributes.color!==void 0&&(Fe=3);let Le,ee,B,H;if(fe){let vt=Jn[fe];Le=vt.vertexShader,ee=vt.fragmentShader}else Le=_.vertexShader,ee=_.fragmentShader,l.update(_),B=l.getVertexShaderID(_),H=l.getFragmentShaderID(_);let N=i.getRenderTarget(),Y=i.state.buffers.depth.getReversed(),Z=F.isInstancedMesh===!0,re=F.isBatchedMesh===!0,ye=!!_.map,G=!!_.matcap,ne=!!j,P=!!_.aoMap,ce=!!_.lightMap,ae=!!_.bumpMap,te=!!_.normalMap,le=!!_.displacementMap,Te=!!_.emissiveMap,_e=!!_.metalnessMap,I=!!_.roughnessMap,T=_.anisotropy>0,J=_.clearcoat>0,he=_.dispersion>0,de=_.iridescence>0,ue=_.sheen>0,ke=_.transmission>0,Ce=T&&!!_.anisotropyMap,Ne=J&&!!_.clearcoatMap,tt=J&&!!_.clearcoatNormalMap,O=J&&!!_.clearcoatRoughnessMap,ie=de&&!!_.iridescenceMap,xe=de&&!!_.iridescenceThicknessMap,Ee=ue&&!!_.sheenColorMap,Re=ue&&!!_.sheenRoughnessMap,ze=!!_.specularMap,ge=!!_.specularColorMap,we=!!_.specularIntensityMap,k=ke&&!!_.transmissionMap,pe=ke&&!!_.thicknessMap,$=!!_.gradientMap,oe=!!_.alphaMap,Pe=_.alphaTest>0,Ae=!!_.alphaHash,Ve=!!_.extensions,bt=di;_.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(bt=i.toneMapping);let Zt={shaderID:fe,shaderType:_.type,shaderName:_.name,vertexShader:Le,fragmentShader:ee,defines:_.defines,customVertexShaderID:B,customFragmentShaderID:H,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:m,batching:re,batchingColor:re&&F._colorsTexture!==null,instancing:Z,instancingColor:Z&&F.instanceColor!==null,instancingMorph:Z&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:N===null?i.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ji,alphaToCoverage:!!_.alphaToCoverage,map:ye,matcap:G,envMap:ne,envMapMode:ne&&j.mapping,envMapCubeUVHeight:z,aoMap:P,lightMap:ce,bumpMap:ae,normalMap:te,displacementMap:d&&le,emissiveMap:Te,normalMapObjectSpace:te&&_.normalMapType===Df,normalMapTangentSpace:te&&_.normalMapType===_h,metalnessMap:_e,roughnessMap:I,anisotropy:T,anisotropyMap:Ce,clearcoat:J,clearcoatMap:Ne,clearcoatNormalMap:tt,clearcoatRoughnessMap:O,dispersion:he,iridescence:de,iridescenceMap:ie,iridescenceThicknessMap:xe,sheen:ue,sheenColorMap:Ee,sheenRoughnessMap:Re,specularMap:ze,specularColorMap:ge,specularIntensityMap:we,transmission:ke,transmissionMap:k,thicknessMap:pe,gradientMap:$,opaque:_.transparent===!1&&_.blending===$i&&_.alphaToCoverage===!1,alphaMap:oe,alphaTest:Pe,alphaHash:Ae,combine:_.combine,mapUv:ye&&M(_.map.channel),aoMapUv:P&&M(_.aoMap.channel),lightMapUv:ce&&M(_.lightMap.channel),bumpMapUv:ae&&M(_.bumpMap.channel),normalMapUv:te&&M(_.normalMap.channel),displacementMapUv:le&&M(_.displacementMap.channel),emissiveMapUv:Te&&M(_.emissiveMap.channel),metalnessMapUv:_e&&M(_.metalnessMap.channel),roughnessMapUv:I&&M(_.roughnessMap.channel),anisotropyMapUv:Ce&&M(_.anisotropyMap.channel),clearcoatMapUv:Ne&&M(_.clearcoatMap.channel),clearcoatNormalMapUv:tt&&M(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&M(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ie&&M(_.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&M(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&M(_.sheenColorMap.channel),sheenRoughnessMapUv:Re&&M(_.sheenRoughnessMap.channel),specularMapUv:ze&&M(_.specularMap.channel),specularColorMapUv:ge&&M(_.specularColorMap.channel),specularIntensityMapUv:we&&M(_.specularIntensityMap.channel),transmissionMapUv:k&&M(_.transmissionMap.channel),thicknessMapUv:pe&&M(_.thicknessMap.channel),alphaMapUv:oe&&M(_.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(te||T),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!q.attributes.uv&&(ye||oe),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Y,skinning:F.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Fe,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:bt,decodeVideoTexture:ye&&_.map.isVideoTexture===!0&&it.getTransfer(_.map.colorSpace)===ht,decodeVideoTextureEmissive:Te&&_.emissiveMap.isVideoTexture===!0&&it.getTransfer(_.emissiveMap.colorSpace)===ht,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===kt,flipSided:_.side===Ft,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ve&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&_.extensions.multiDraw===!0||re)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Zt.vertexUv1s=c.has(1),Zt.vertexUv2s=c.has(2),Zt.vertexUv3s=c.has(3),c.clear(),Zt}function p(_){let x=[];if(_.shaderID?x.push(_.shaderID):(x.push(_.customVertexShaderID),x.push(_.customFragmentShaderID)),_.defines!==void 0)for(let w in _.defines)x.push(w),x.push(_.defines[w]);return _.isRawShaderMaterial===!1&&(S(x,_),y(x,_),x.push(i.outputColorSpace)),x.push(_.customProgramCacheKey),x.join()}function S(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapCubeUVHeight),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.morphAttributeCount),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)}function y(_,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),_.push(a.mask)}function v(_){let x=g[_.type],w;if(x){let L=Jn[x];w=Hn.clone(L.uniforms)}else w=_.uniforms;return w}function A(_,x){let w;for(let L=0,F=h.length;L<F;L++){let U=h[L];if(U.cacheKey===x){w=U,++w.usedTimes;break}}return w===void 0&&(w=new Rx(i,x,_,s),h.push(w)),w}function b(_){if(--_.usedTimes===0){let x=h.indexOf(_);h[x]=h[h.length-1],h.pop(),_.destroy()}}function R(_){l.remove(_)}function E(){l.dispose()}return{getParameters:u,getProgramCacheKey:p,getUniforms:v,acquireProgram:A,releaseProgram:b,releaseShaderCache:R,programs:h,dispose:E}}function Ix(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Lx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function gd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function vd(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(f,d,m,g,M,u){let p=i[e];return p===void 0?(p={id:f.id,object:f,geometry:d,material:m,groupOrder:g,renderOrder:f.renderOrder,z:M,group:u},i[e]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=m,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=M,p.group=u),e++,p}function a(f,d,m,g,M,u){let p=o(f,d,m,g,M,u);m.transmission>0?n.push(p):m.transparent===!0?r.push(p):t.push(p)}function l(f,d,m,g,M,u){let p=o(f,d,m,g,M,u);m.transmission>0?n.unshift(p):m.transparent===!0?r.unshift(p):t.unshift(p)}function c(f,d){t.length>1&&t.sort(f||Lx),n.length>1&&n.sort(d||gd),r.length>1&&r.sort(d||gd)}function h(){for(let f=e,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function Dx(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new vd,i.set(n,[o])):r>=s.length?(o=new vd,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ux(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Ue};break;case"SpotLight":t={position:new D,direction:new D,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Nx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Fx=0;function Bx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ox(i){let e=new Ux,t=Nx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let r=new D,s=new ut,o=new ut;function a(c){let h=0,f=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let m=0,g=0,M=0,u=0,p=0,S=0,y=0,v=0,A=0,b=0,R=0;c.sort(Bx);for(let _=0,x=c.length;_<x;_++){let w=c[_],L=w.color,F=w.intensity,U=w.distance,q=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=L.r*F,f+=L.g*F,d+=L.b*F;else if(w.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(w.sh.coefficients[W],F);R++}else if(w.isDirectionalLight){let W=e.get(w);if(W.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let j=w.shadow,z=t.get(w);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,n.directionalShadow[m]=z,n.directionalShadowMap[m]=q,n.directionalShadowMatrix[m]=w.shadow.matrix,S++}n.directional[m]=W,m++}else if(w.isSpotLight){let W=e.get(w);W.position.setFromMatrixPosition(w.matrixWorld),W.color.copy(L).multiplyScalar(F),W.distance=U,W.coneCos=Math.cos(w.angle),W.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),W.decay=w.decay,n.spot[M]=W;let j=w.shadow;if(w.map&&(n.spotLightMap[A]=w.map,A++,j.updateMatrices(w),w.castShadow&&b++),n.spotLightMatrix[M]=j.matrix,w.castShadow){let z=t.get(w);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,n.spotShadow[M]=z,n.spotShadowMap[M]=q,v++}M++}else if(w.isRectAreaLight){let W=e.get(w);W.color.copy(L).multiplyScalar(F),W.halfWidth.set(w.width*.5,0,0),W.halfHeight.set(0,w.height*.5,0),n.rectArea[u]=W,u++}else if(w.isPointLight){let W=e.get(w);if(W.color.copy(w.color).multiplyScalar(w.intensity),W.distance=w.distance,W.decay=w.decay,w.castShadow){let j=w.shadow,z=t.get(w);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,z.shadowCameraNear=j.camera.near,z.shadowCameraFar=j.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=w.shadow.matrix,y++}n.point[g]=W,g++}else if(w.isHemisphereLight){let W=e.get(w);W.skyColor.copy(w.color).multiplyScalar(F),W.groundColor.copy(w.groundColor).multiplyScalar(F),n.hemi[p]=W,p++}}u>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let E=n.hash;(E.directionalLength!==m||E.pointLength!==g||E.spotLength!==M||E.rectAreaLength!==u||E.hemiLength!==p||E.numDirectionalShadows!==S||E.numPointShadows!==y||E.numSpotShadows!==v||E.numSpotMaps!==A||E.numLightProbes!==R)&&(n.directional.length=m,n.spot.length=M,n.rectArea.length=u,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+A-b,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=R,E.directionalLength=m,E.pointLength=g,E.spotLength=M,E.rectAreaLength=u,E.hemiLength=p,E.numDirectionalShadows=S,E.numPointShadows=y,E.numSpotShadows=v,E.numSpotMaps=A,E.numLightProbes=R,n.version=Fx++)}function l(c,h){let f=0,d=0,m=0,g=0,M=0,u=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){let y=c[p];if(y.isDirectionalLight){let v=n.directional[f];v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(u),f++}else if(y.isSpotLight){let v=n.spot[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(u),v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(u),m++}else if(y.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(u),o.identity(),s.copy(y.matrixWorld),s.premultiply(u),o.extractRotation(s),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(u),d++}else if(y.isHemisphereLight){let v=n.hemi[M];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(u),M++}}}return{setup:a,setupView:l,state:n}}function _d(i){let e=new Ox(i),t=[],n=[];function r(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function kx(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new _d(i),e.set(r,[a])):s>=o.length?(a=new _d(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var zx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Gx(i,e,t){let n=new $r,r=new me,s=new me,o=new ct,a=new wa({depthPacking:Lf}),l=new Ta,c={},h=t.maxTextureSize,f={[li]:Ft,[Ft]:li,[kt]:kt},d=new mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:zx,fragmentShader:Hx}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new xt;g.setAttribute("position",new _t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Je(g,d),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ih;let p=this.type;this.render=function(b,R,E){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||b.length===0)return;let _=i.getRenderTarget(),x=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),L=i.state;L.setBlending(zn),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let F=p!==qn&&this.type===qn,U=p===qn&&this.type!==qn;for(let q=0,W=b.length;q<W;q++){let j=b[q],z=j.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);let fe=z.getFrameExtents();if(r.multiply(fe),s.copy(z.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/fe.x),r.x=s.x*fe.x,z.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/fe.y),r.y=s.y*fe.y,z.mapSize.y=s.y)),z.map===null||F===!0||U===!0){let Se=this.type!==qn?{minFilter:wn,magFilter:wn}:{};z.map!==null&&z.map.dispose(),z.map=new Nt(r.x,r.y,Se),z.map.texture.name=j.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let ve=z.getViewportCount();for(let Se=0;Se<ve;Se++){let Fe=z.getViewport(Se);o.set(s.x*Fe.x,s.y*Fe.y,s.x*Fe.z,s.y*Fe.w),L.viewport(o),z.updateMatrices(j,Se),n=z.getFrustum(),v(R,E,z.camera,j,this.type)}z.isPointLightShadow!==!0&&this.type===qn&&S(z,E),z.needsUpdate=!1}p=this.type,u.needsUpdate=!1,i.setRenderTarget(_,x,w)};function S(b,R){let E=e.update(M);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Nt(r.x,r.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(R,null,E,d,M,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value=b.mapSize,m.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(R,null,E,m,M,null)}function y(b,R,E,_){let x=null,w=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(w!==void 0)x=w;else if(x=E.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let L=x.uuid,F=R.uuid,U=c[L];U===void 0&&(U={},c[L]=U);let q=U[F];q===void 0&&(q=x.clone(),U[F]=q,R.addEventListener("dispose",A)),x=q}if(x.visible=R.visible,x.wireframe=R.wireframe,_===qn?x.side=R.shadowSide!==null?R.shadowSide:R.side:x.side=R.shadowSide!==null?R.shadowSide:f[R.side],x.alphaMap=R.alphaMap,x.alphaTest=R.alphaTest,x.map=R.map,x.clipShadows=R.clipShadows,x.clippingPlanes=R.clippingPlanes,x.clipIntersection=R.clipIntersection,x.displacementMap=R.displacementMap,x.displacementScale=R.displacementScale,x.displacementBias=R.displacementBias,x.wireframeLinewidth=R.wireframeLinewidth,x.linewidth=R.linewidth,E.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let L=i.properties.get(x);L.light=E}return x}function v(b,R,E,_,x){if(b.visible===!1)return;if(b.layers.test(R.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&x===qn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let F=e.update(b),U=b.material;if(Array.isArray(U)){let q=F.groups;for(let W=0,j=q.length;W<j;W++){let z=q[W],fe=U[z.materialIndex];if(fe&&fe.visible){let ve=y(b,fe,_,x);b.onBeforeShadow(i,b,R,E,F,ve,z),i.renderBufferDirect(E,null,F,ve,b,z),b.onAfterShadow(i,b,R,E,F,ve,z)}}}else if(U.visible){let q=y(b,U,_,x);b.onBeforeShadow(i,b,R,E,F,q,null),i.renderBufferDirect(E,null,F,q,b,null),b.onAfterShadow(i,b,R,E,F,q,null)}}let L=b.children;for(let F=0,U=L.length;F<U;F++)v(L[F],R,E,_,x)}function A(b){b.target.removeEventListener("dispose",A);for(let E in c){let _=c[E],x=b.target.uuid;x in _&&(_[x].dispose(),delete _[x])}}}var Vx={[Ha]:Ga,[Va]:qa,[Wa]:Ya,[Ki]:Xa,[Ga]:Ha,[qa]:Va,[Ya]:Wa,[Xa]:Ki};function Wx(i,e){function t(){let k=!1,pe=new ct,$=null,oe=new ct(0,0,0,0);return{setMask:function(Pe){$!==Pe&&!k&&(i.colorMask(Pe,Pe,Pe,Pe),$=Pe)},setLocked:function(Pe){k=Pe},setClear:function(Pe,Ae,Ve,bt,Zt){Zt===!0&&(Pe*=bt,Ae*=bt,Ve*=bt),pe.set(Pe,Ae,Ve,bt),oe.equals(pe)===!1&&(i.clearColor(Pe,Ae,Ve,bt),oe.copy(pe))},reset:function(){k=!1,$=null,oe.set(-1,0,0,0)}}}function n(){let k=!1,pe=!1,$=null,oe=null,Pe=null;return{setReversed:function(Ae){if(pe!==Ae){let Ve=e.get("EXT_clip_control");pe?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT);let bt=Pe;Pe=null,this.setClear(bt)}pe=Ae},getReversed:function(){return pe},setTest:function(Ae){Ae?N(i.DEPTH_TEST):Y(i.DEPTH_TEST)},setMask:function(Ae){$!==Ae&&!k&&(i.depthMask(Ae),$=Ae)},setFunc:function(Ae){if(pe&&(Ae=Vx[Ae]),oe!==Ae){switch(Ae){case Ha:i.depthFunc(i.NEVER);break;case Ga:i.depthFunc(i.ALWAYS);break;case Va:i.depthFunc(i.LESS);break;case Ki:i.depthFunc(i.LEQUAL);break;case Wa:i.depthFunc(i.EQUAL);break;case Xa:i.depthFunc(i.GEQUAL);break;case qa:i.depthFunc(i.GREATER);break;case Ya:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}oe=Ae}},setLocked:function(Ae){k=Ae},setClear:function(Ae){Pe!==Ae&&(pe&&(Ae=1-Ae),i.clearDepth(Ae),Pe=Ae)},reset:function(){k=!1,$=null,oe=null,Pe=null,pe=!1}}}function r(){let k=!1,pe=null,$=null,oe=null,Pe=null,Ae=null,Ve=null,bt=null,Zt=null;return{setTest:function(vt){k||(vt?N(i.STENCIL_TEST):Y(i.STENCIL_TEST))},setMask:function(vt){pe!==vt&&!k&&(i.stencilMask(vt),pe=vt)},setFunc:function(vt,Ln,ei){($!==vt||oe!==Ln||Pe!==ei)&&(i.stencilFunc(vt,Ln,ei),$=vt,oe=Ln,Pe=ei)},setOp:function(vt,Ln,ei){(Ae!==vt||Ve!==Ln||bt!==ei)&&(i.stencilOp(vt,Ln,ei),Ae=vt,Ve=Ln,bt=ei)},setLocked:function(vt){k=vt},setClear:function(vt){Zt!==vt&&(i.clearStencil(vt),Zt=vt)},reset:function(){k=!1,pe=null,$=null,oe=null,Pe=null,Ae=null,Ve=null,bt=null,Zt=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,h={},f={},d=new WeakMap,m=[],g=null,M=!1,u=null,p=null,S=null,y=null,v=null,A=null,b=null,R=new Ue(0,0,0),E=0,_=!1,x=null,w=null,L=null,F=null,U=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,j=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(z)[1]),W=j>=1):z.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),W=j>=2);let fe=null,ve={},Se=i.getParameter(i.SCISSOR_BOX),Fe=i.getParameter(i.VIEWPORT),Le=new ct().fromArray(Se),ee=new ct().fromArray(Fe);function B(k,pe,$,oe){let Pe=new Uint8Array(4),Ae=i.createTexture();i.bindTexture(k,Ae),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<$;Ve++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,oe,0,i.RGBA,i.UNSIGNED_BYTE,Pe):i.texImage2D(pe+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pe);return Ae}let H={};H[i.TEXTURE_2D]=B(i.TEXTURE_2D,i.TEXTURE_2D,1),H[i.TEXTURE_CUBE_MAP]=B(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[i.TEXTURE_2D_ARRAY]=B(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H[i.TEXTURE_3D]=B(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),N(i.DEPTH_TEST),o.setFunc(Ki),ae(!1),te(nh),N(i.CULL_FACE),P(zn);function N(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function Y(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Z(k,pe){return f[k]!==pe?(i.bindFramebuffer(k,pe),f[k]=pe,k===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=pe),k===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function re(k,pe){let $=m,oe=!1;if(k){$=d.get(pe),$===void 0&&($=[],d.set(pe,$));let Pe=k.textures;if($.length!==Pe.length||$[0]!==i.COLOR_ATTACHMENT0){for(let Ae=0,Ve=Pe.length;Ae<Ve;Ae++)$[Ae]=i.COLOR_ATTACHMENT0+Ae;$.length=Pe.length,oe=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,oe=!0);oe&&i.drawBuffers($)}function ye(k){return g!==k?(i.useProgram(k),g=k,!0):!1}let G={[Bn]:i.FUNC_ADD,[ff]:i.FUNC_SUBTRACT,[df]:i.FUNC_REVERSE_SUBTRACT};G[pf]=i.MIN,G[mf]=i.MAX;let ne={[za]:i.ZERO,[es]:i.ONE,[gf]:i.SRC_COLOR,[ha]:i.SRC_ALPHA,[Sf]:i.SRC_ALPHA_SATURATE,[yf]:i.DST_COLOR,[_f]:i.DST_ALPHA,[vf]:i.ONE_MINUS_SRC_COLOR,[ua]:i.ONE_MINUS_SRC_ALPHA,[Mf]:i.ONE_MINUS_DST_COLOR,[xf]:i.ONE_MINUS_DST_ALPHA,[bf]:i.CONSTANT_COLOR,[Ef]:i.ONE_MINUS_CONSTANT_COLOR,[wf]:i.CONSTANT_ALPHA,[Tf]:i.ONE_MINUS_CONSTANT_ALPHA};function P(k,pe,$,oe,Pe,Ae,Ve,bt,Zt,vt){if(k===zn){M===!0&&(Y(i.BLEND),M=!1);return}if(M===!1&&(N(i.BLEND),M=!0),k!==ka){if(k!==u||vt!==_){if((p!==Bn||v!==Bn)&&(i.blendEquation(i.FUNC_ADD),p=Bn,v=Bn),vt)switch(k){case $i:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fi:i.blendFunc(i.ONE,i.ONE);break;case rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case $i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}S=null,y=null,A=null,b=null,R.set(0,0,0),E=0,u=k,_=vt}return}Pe=Pe||pe,Ae=Ae||$,Ve=Ve||oe,(pe!==p||Pe!==v)&&(i.blendEquationSeparate(G[pe],G[Pe]),p=pe,v=Pe),($!==S||oe!==y||Ae!==A||Ve!==b)&&(i.blendFuncSeparate(ne[$],ne[oe],ne[Ae],ne[Ve]),S=$,y=oe,A=Ae,b=Ve),(bt.equals(R)===!1||Zt!==E)&&(i.blendColor(bt.r,bt.g,bt.b,Zt),R.copy(bt),E=Zt),u=k,_=!1}function ce(k,pe){k.side===kt?Y(i.CULL_FACE):N(i.CULL_FACE);let $=k.side===Ft;pe&&($=!$),ae($),k.blending===$i&&k.transparent===!1?P(zn):P(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),s.setMask(k.colorWrite);let oe=k.stencilWrite;a.setTest(oe),oe&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Te(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?N(i.SAMPLE_ALPHA_TO_COVERAGE):Y(i.SAMPLE_ALPHA_TO_COVERAGE)}function ae(k){x!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),x=k)}function te(k){k!==hf?(N(i.CULL_FACE),k!==w&&(k===nh?i.cullFace(i.BACK):k===uf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Y(i.CULL_FACE),w=k}function le(k){k!==L&&(W&&i.lineWidth(k),L=k)}function Te(k,pe,$){k?(N(i.POLYGON_OFFSET_FILL),(F!==pe||U!==$)&&(i.polygonOffset(pe,$),F=pe,U=$)):Y(i.POLYGON_OFFSET_FILL)}function _e(k){k?N(i.SCISSOR_TEST):Y(i.SCISSOR_TEST)}function I(k){k===void 0&&(k=i.TEXTURE0+q-1),fe!==k&&(i.activeTexture(k),fe=k)}function T(k,pe,$){$===void 0&&(fe===null?$=i.TEXTURE0+q-1:$=fe);let oe=ve[$];oe===void 0&&(oe={type:void 0,texture:void 0},ve[$]=oe),(oe.type!==k||oe.texture!==pe)&&(fe!==$&&(i.activeTexture($),fe=$),i.bindTexture(k,pe||H[k]),oe.type=k,oe.texture=pe)}function J(){let k=ve[fe];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function he(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function de(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ue(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ke(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ce(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ne(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function tt(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function O(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ie(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xe(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ee(k){Le.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Le.copy(k))}function Re(k){ee.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),ee.copy(k))}function ze(k,pe){let $=c.get(pe);$===void 0&&($=new WeakMap,c.set(pe,$));let oe=$.get(k);oe===void 0&&(oe=i.getUniformBlockIndex(pe,k.name),$.set(k,oe))}function ge(k,pe){let oe=c.get(pe).get(k);l.get(pe)!==oe&&(i.uniformBlockBinding(pe,oe,k.__bindingPointIndex),l.set(pe,oe))}function we(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},fe=null,ve={},f={},d=new WeakMap,m=[],g=null,M=!1,u=null,p=null,S=null,y=null,v=null,A=null,b=null,R=new Ue(0,0,0),E=0,_=!1,x=null,w=null,L=null,F=null,U=null,Le.set(0,0,i.canvas.width,i.canvas.height),ee.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:N,disable:Y,bindFramebuffer:Z,drawBuffers:re,useProgram:ye,setBlending:P,setMaterial:ce,setFlipSided:ae,setCullFace:te,setLineWidth:le,setPolygonOffset:Te,setScissorTest:_e,activeTexture:I,bindTexture:T,unbindTexture:J,compressedTexImage2D:he,compressedTexImage3D:de,texImage2D:ie,texImage3D:xe,updateUBOMapping:ze,uniformBlockBinding:ge,texStorage2D:tt,texStorage3D:O,texSubImage2D:ue,texSubImage3D:ke,compressedTexSubImage2D:Ce,compressedTexSubImage3D:Ne,scissor:Ee,viewport:Re,reset:we}}function Xx(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,h=new WeakMap,f,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return m?new OffscreenCanvas(I,T):Ps("canvas")}function M(I,T,J){let he=1,de=_e(I);if((de.width>J||de.height>J)&&(he=J/Math.max(de.width,de.height)),he<1)if(typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&I instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&I instanceof ImageBitmap||typeof VideoFrame!="undefined"&&I instanceof VideoFrame){let ue=Math.floor(he*de.width),ke=Math.floor(he*de.height);f===void 0&&(f=g(ue,ke));let Ce=T?g(ue,ke):f;return Ce.width=ue,Ce.height=ke,Ce.getContext("2d").drawImage(I,0,0,ue,ke),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+ue+"x"+ke+")."),Ce}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),I;return I}function u(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(I,T,J,he,de=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ue=T;if(T===i.RED&&(J===i.FLOAT&&(ue=i.R32F),J===i.HALF_FLOAT&&(ue=i.R16F),J===i.UNSIGNED_BYTE&&(ue=i.R8)),T===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(ue=i.R8UI),J===i.UNSIGNED_SHORT&&(ue=i.R16UI),J===i.UNSIGNED_INT&&(ue=i.R32UI),J===i.BYTE&&(ue=i.R8I),J===i.SHORT&&(ue=i.R16I),J===i.INT&&(ue=i.R32I)),T===i.RG&&(J===i.FLOAT&&(ue=i.RG32F),J===i.HALF_FLOAT&&(ue=i.RG16F),J===i.UNSIGNED_BYTE&&(ue=i.RG8)),T===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(ue=i.RG8UI),J===i.UNSIGNED_SHORT&&(ue=i.RG16UI),J===i.UNSIGNED_INT&&(ue=i.RG32UI),J===i.BYTE&&(ue=i.RG8I),J===i.SHORT&&(ue=i.RG16I),J===i.INT&&(ue=i.RG32I)),T===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(ue=i.RGB8UI),J===i.UNSIGNED_SHORT&&(ue=i.RGB16UI),J===i.UNSIGNED_INT&&(ue=i.RGB32UI),J===i.BYTE&&(ue=i.RGB8I),J===i.SHORT&&(ue=i.RGB16I),J===i.INT&&(ue=i.RGB32I)),T===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(ue=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(ue=i.RGBA16UI),J===i.UNSIGNED_INT&&(ue=i.RGBA32UI),J===i.BYTE&&(ue=i.RGBA8I),J===i.SHORT&&(ue=i.RGBA16I),J===i.INT&&(ue=i.RGBA32I)),T===i.RGB&&J===i.UNSIGNED_INT_5_9_9_9_REV&&(ue=i.RGB9_E5),T===i.RGBA){let ke=de?Rs:it.getTransfer(he);J===i.FLOAT&&(ue=i.RGBA32F),J===i.HALF_FLOAT&&(ue=i.RGBA16F),J===i.UNSIGNED_BYTE&&(ue=ke===ht?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT_4_4_4_4&&(ue=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(ue=i.RGB5_A1)}return(ue===i.R16F||ue===i.R32F||ue===i.RG16F||ue===i.RG32F||ue===i.RGBA16F||ue===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function v(I,T){let J;return I?T===null||T===Di||T===hr?J=i.DEPTH24_STENCIL8:T===Zn?J=i.DEPTH32F_STENCIL8:T===ns&&(J=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Di||T===hr?J=i.DEPTH_COMPONENT24:T===Zn?J=i.DEPTH_COMPONENT32F:T===ns&&(J=i.DEPTH_COMPONENT16),J}function A(I,T){return u(I)===!0||I.isFramebufferTexture&&I.minFilter!==wn&&I.minFilter!==On?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function b(I){let T=I.target;T.removeEventListener("dispose",b),E(T),T.isVideoTexture&&h.delete(T)}function R(I){let T=I.target;T.removeEventListener("dispose",R),x(T)}function E(I){let T=n.get(I);if(T.__webglInit===void 0)return;let J=I.source,he=d.get(J);if(he){let de=he[T.__cacheKey];de.usedTimes--,de.usedTimes===0&&_(I),Object.keys(he).length===0&&d.delete(J)}n.remove(I)}function _(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let J=I.source,he=d.get(J);delete he[T.__cacheKey],o.memory.textures--}function x(I){let T=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(T.__webglFramebuffer[he]))for(let de=0;de<T.__webglFramebuffer[he].length;de++)i.deleteFramebuffer(T.__webglFramebuffer[he][de]);else i.deleteFramebuffer(T.__webglFramebuffer[he]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[he])}else{if(Array.isArray(T.__webglFramebuffer))for(let he=0;he<T.__webglFramebuffer.length;he++)i.deleteFramebuffer(T.__webglFramebuffer[he]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let he=0;he<T.__webglColorRenderbuffer.length;he++)T.__webglColorRenderbuffer[he]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[he]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let J=I.textures;for(let he=0,de=J.length;he<de;he++){let ue=n.get(J[he]);ue.__webglTexture&&(i.deleteTexture(ue.__webglTexture),o.memory.textures--),n.remove(J[he])}n.remove(I)}let w=0;function L(){w=0}function F(){let I=w;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),w+=1,I}function U(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function q(I,T){let J=n.get(I);if(I.isVideoTexture&&le(I),I.isRenderTargetTexture===!1&&I.version>0&&J.__version!==I.version){let he=I.image;if(he===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(J,I,T);return}}t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+T)}function W(I,T){let J=n.get(I);if(I.version>0&&J.__version!==I.version){ee(J,I,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+T)}function j(I,T){let J=n.get(I);if(I.version>0&&J.__version!==I.version){ee(J,I,T);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+T)}function z(I,T){let J=n.get(I);if(I.version>0&&J.__version!==I.version){B(J,I,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+T)}let fe={[Ti]:i.REPEAT,[wi]:i.CLAMP_TO_EDGE,[fa]:i.MIRRORED_REPEAT},ve={[wn]:i.NEAREST,[Pf]:i.NEAREST_MIPMAP_NEAREST,[ro]:i.NEAREST_MIPMAP_LINEAR,[On]:i.LINEAR,[tl]:i.LINEAR_MIPMAP_NEAREST,[Li]:i.LINEAR_MIPMAP_LINEAR},Se={[Uf]:i.NEVER,[zf]:i.ALWAYS,[Nf]:i.LESS,[xh]:i.LEQUAL,[Ff]:i.EQUAL,[kf]:i.GEQUAL,[Bf]:i.GREATER,[Of]:i.NOTEQUAL};function Fe(I,T){if(T.type===Zn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===On||T.magFilter===tl||T.magFilter===ro||T.magFilter===Li||T.minFilter===On||T.minFilter===tl||T.minFilter===ro||T.minFilter===Li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,fe[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,fe[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,fe[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,ve[T.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,ve[T.minFilter]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Se[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===wn||T.minFilter!==ro&&T.minFilter!==Li||T.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Le(I,T){let J=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",b));let he=T.source,de=d.get(he);de===void 0&&(de={},d.set(he,de));let ue=U(T);if(ue!==I.__cacheKey){de[ue]===void 0&&(de[ue]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),de[ue].usedTimes++;let ke=de[I.__cacheKey];ke!==void 0&&(de[I.__cacheKey].usedTimes--,ke.usedTimes===0&&_(T)),I.__cacheKey=ue,I.__webglTexture=de[ue].texture}return J}function ee(I,T,J){let he=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(he=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(he=i.TEXTURE_3D);let de=Le(I,T),ue=T.source;t.bindTexture(he,I.__webglTexture,i.TEXTURE0+J);let ke=n.get(ue);if(ue.version!==ke.__version||de===!0){t.activeTexture(i.TEXTURE0+J);let Ce=it.getPrimaries(it.workingColorSpace),Ne=T.colorSpace===pi?null:it.getPrimaries(T.colorSpace),tt=T.colorSpace===pi||Ce===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let O=M(T.image,!1,r.maxTextureSize);O=Te(T,O);let ie=s.convert(T.format,T.colorSpace),xe=s.convert(T.type),Ee=y(T.internalFormat,ie,xe,T.colorSpace,T.isVideoTexture);Fe(he,T);let Re,ze=T.mipmaps,ge=T.isVideoTexture!==!0,we=ke.__version===void 0||de===!0,k=ue.dataReady,pe=A(T,O);if(T.isDepthTexture)Ee=v(T.format===Qi,T.type),we&&(ge?t.texStorage2D(i.TEXTURE_2D,1,Ee,O.width,O.height):t.texImage2D(i.TEXTURE_2D,0,Ee,O.width,O.height,0,ie,xe,null));else if(T.isDataTexture)if(ze.length>0){ge&&we&&t.texStorage2D(i.TEXTURE_2D,pe,Ee,ze[0].width,ze[0].height);for(let $=0,oe=ze.length;$<oe;$++)Re=ze[$],ge?k&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,Re.width,Re.height,ie,xe,Re.data):t.texImage2D(i.TEXTURE_2D,$,Ee,Re.width,Re.height,0,ie,xe,Re.data);T.generateMipmaps=!1}else ge?(we&&t.texStorage2D(i.TEXTURE_2D,pe,Ee,O.width,O.height),k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,O.width,O.height,ie,xe,O.data)):t.texImage2D(i.TEXTURE_2D,0,Ee,O.width,O.height,0,ie,xe,O.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ge&&we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,Ee,ze[0].width,ze[0].height,O.depth);for(let $=0,oe=ze.length;$<oe;$++)if(Re=ze[$],T.format!==Cn)if(ie!==null)if(ge){if(k)if(T.layerUpdates.size>0){let Pe=Ah(Re.width,Re.height,T.format,T.type);for(let Ae of T.layerUpdates){let Ve=Re.data.subarray(Ae*Pe/Re.data.BYTES_PER_ELEMENT,(Ae+1)*Pe/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,Ae,Re.width,Re.height,1,ie,Ve)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Re.width,Re.height,O.depth,ie,Re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,Ee,Re.width,Re.height,O.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?k&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Re.width,Re.height,O.depth,ie,xe,Re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,$,Ee,Re.width,Re.height,O.depth,0,ie,xe,Re.data)}else{ge&&we&&t.texStorage2D(i.TEXTURE_2D,pe,Ee,ze[0].width,ze[0].height);for(let $=0,oe=ze.length;$<oe;$++)Re=ze[$],T.format!==Cn?ie!==null?ge?k&&t.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,Re.width,Re.height,ie,Re.data):t.compressedTexImage2D(i.TEXTURE_2D,$,Ee,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?k&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,Re.width,Re.height,ie,xe,Re.data):t.texImage2D(i.TEXTURE_2D,$,Ee,Re.width,Re.height,0,ie,xe,Re.data)}else if(T.isDataArrayTexture)if(ge){if(we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,Ee,O.width,O.height,O.depth),k)if(T.layerUpdates.size>0){let $=Ah(O.width,O.height,T.format,T.type);for(let oe of T.layerUpdates){let Pe=O.data.subarray(oe*$/O.data.BYTES_PER_ELEMENT,(oe+1)*$/O.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,oe,O.width,O.height,1,ie,xe,Pe)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,ie,xe,O.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ee,O.width,O.height,O.depth,0,ie,xe,O.data);else if(T.isData3DTexture)ge?(we&&t.texStorage3D(i.TEXTURE_3D,pe,Ee,O.width,O.height,O.depth),k&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,ie,xe,O.data)):t.texImage3D(i.TEXTURE_3D,0,Ee,O.width,O.height,O.depth,0,ie,xe,O.data);else if(T.isFramebufferTexture){if(we)if(ge)t.texStorage2D(i.TEXTURE_2D,pe,Ee,O.width,O.height);else{let $=O.width,oe=O.height;for(let Pe=0;Pe<pe;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,Ee,$,oe,0,ie,xe,null),$>>=1,oe>>=1}}else if(ze.length>0){if(ge&&we){let $=_e(ze[0]);t.texStorage2D(i.TEXTURE_2D,pe,Ee,$.width,$.height)}for(let $=0,oe=ze.length;$<oe;$++)Re=ze[$],ge?k&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,ie,xe,Re):t.texImage2D(i.TEXTURE_2D,$,Ee,ie,xe,Re);T.generateMipmaps=!1}else if(ge){if(we){let $=_e(O);t.texStorage2D(i.TEXTURE_2D,pe,Ee,$.width,$.height)}k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ie,xe,O)}else t.texImage2D(i.TEXTURE_2D,0,Ee,ie,xe,O);u(T)&&p(he),ke.__version=ue.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function B(I,T,J){if(T.image.length!==6)return;let he=Le(I,T),de=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+J);let ue=n.get(de);if(de.version!==ue.__version||he===!0){t.activeTexture(i.TEXTURE0+J);let ke=it.getPrimaries(it.workingColorSpace),Ce=T.colorSpace===pi?null:it.getPrimaries(T.colorSpace),Ne=T.colorSpace===pi||ke===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let tt=T.isCompressedTexture||T.image[0].isCompressedTexture,O=T.image[0]&&T.image[0].isDataTexture,ie=[];for(let oe=0;oe<6;oe++)!tt&&!O?ie[oe]=M(T.image[oe],!0,r.maxCubemapSize):ie[oe]=O?T.image[oe].image:T.image[oe],ie[oe]=Te(T,ie[oe]);let xe=ie[0],Ee=s.convert(T.format,T.colorSpace),Re=s.convert(T.type),ze=y(T.internalFormat,Ee,Re,T.colorSpace),ge=T.isVideoTexture!==!0,we=ue.__version===void 0||he===!0,k=de.dataReady,pe=A(T,xe);Fe(i.TEXTURE_CUBE_MAP,T);let $;if(tt){ge&&we&&t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,ze,xe.width,xe.height);for(let oe=0;oe<6;oe++){$=ie[oe].mipmaps;for(let Pe=0;Pe<$.length;Pe++){let Ae=$[Pe];T.format!==Cn?Ee!==null?ge?k&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe,0,0,Ae.width,Ae.height,Ee,Ae.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe,ze,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe,0,0,Ae.width,Ae.height,Ee,Re,Ae.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe,ze,Ae.width,Ae.height,0,Ee,Re,Ae.data)}}}else{if($=T.mipmaps,ge&&we){$.length>0&&pe++;let oe=_e(ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,ze,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(O){ge?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,ie[oe].width,ie[oe].height,Ee,Re,ie[oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,ze,ie[oe].width,ie[oe].height,0,Ee,Re,ie[oe].data);for(let Pe=0;Pe<$.length;Pe++){let Ve=$[Pe].image[oe].image;ge?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe+1,0,0,Ve.width,Ve.height,Ee,Re,Ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe+1,ze,Ve.width,Ve.height,0,Ee,Re,Ve.data)}}else{ge?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ee,Re,ie[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,ze,Ee,Re,ie[oe]);for(let Pe=0;Pe<$.length;Pe++){let Ae=$[Pe];ge?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe+1,0,0,Ee,Re,Ae.image[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe+1,ze,Ee,Re,Ae.image[oe])}}}u(T)&&p(i.TEXTURE_CUBE_MAP),ue.__version=de.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function H(I,T,J,he,de,ue){let ke=s.convert(J.format,J.colorSpace),Ce=s.convert(J.type),Ne=y(J.internalFormat,ke,Ce,J.colorSpace),tt=n.get(T),O=n.get(J);if(O.__renderTarget=T,!tt.__hasExternalTextures){let ie=Math.max(1,T.width>>ue),xe=Math.max(1,T.height>>ue);de===i.TEXTURE_3D||de===i.TEXTURE_2D_ARRAY?t.texImage3D(de,ue,Ne,ie,xe,T.depth,0,ke,Ce,null):t.texImage2D(de,ue,Ne,ie,xe,0,ke,Ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),te(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,de,O.__webglTexture,0,ae(T)):(de===i.TEXTURE_2D||de>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,he,de,O.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function N(I,T,J){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let he=T.depthTexture,de=he&&he.isDepthTexture?he.type:null,ue=v(T.stencilBuffer,de),ke=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=ae(T);te(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce,ue,T.width,T.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,ue,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ue,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ke,i.RENDERBUFFER,I)}else{let he=T.textures;for(let de=0;de<he.length;de++){let ue=he[de],ke=s.convert(ue.format,ue.colorSpace),Ce=s.convert(ue.type),Ne=y(ue.internalFormat,ke,Ce,ue.colorSpace),tt=ae(T);J&&te(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,Ne,T.width,T.height):te(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt,Ne,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Ne,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Y(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let he=n.get(T.depthTexture);he.__renderTarget=T,(!he.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),q(T.depthTexture,0);let de=he.__webglTexture,ue=ae(T);if(T.depthTexture.format===Ji)te(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0);else if(T.depthTexture.format===Qi)te(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function Z(I){let T=n.get(I),J=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let he=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),he){let de=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,he.removeEventListener("dispose",de)};he.addEventListener("dispose",de),T.__depthDisposeCallback=de}T.__boundDepthTexture=he}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");Y(T.__webglFramebuffer,I)}else if(J){T.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[he]),T.__webglDepthbuffer[he]===void 0)T.__webglDepthbuffer[he]=i.createRenderbuffer(),N(T.__webglDepthbuffer[he],I,!1);else{let de=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=T.__webglDepthbuffer[he];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,ue)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),N(T.__webglDepthbuffer,I,!1);else{let he=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,de)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function re(I,T,J){let he=n.get(I);T!==void 0&&H(he.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&Z(I)}function ye(I){let T=I.texture,J=n.get(I),he=n.get(T);I.addEventListener("dispose",R);let de=I.textures,ue=I.isWebGLCubeRenderTarget===!0,ke=de.length>1;if(ke||(he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture()),he.__version=T.version,o.memory.textures++),ue){J.__webglFramebuffer=[];for(let Ce=0;Ce<6;Ce++)if(T.mipmaps&&T.mipmaps.length>0){J.__webglFramebuffer[Ce]=[];for(let Ne=0;Ne<T.mipmaps.length;Ne++)J.__webglFramebuffer[Ce][Ne]=i.createFramebuffer()}else J.__webglFramebuffer[Ce]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){J.__webglFramebuffer=[];for(let Ce=0;Ce<T.mipmaps.length;Ce++)J.__webglFramebuffer[Ce]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(ke)for(let Ce=0,Ne=de.length;Ce<Ne;Ce++){let tt=n.get(de[Ce]);tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&te(I)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Ce=0;Ce<de.length;Ce++){let Ne=de[Ce];J.__webglColorRenderbuffer[Ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[Ce]);let tt=s.convert(Ne.format,Ne.colorSpace),O=s.convert(Ne.type),ie=y(Ne.internalFormat,tt,O,Ne.colorSpace,I.isXRRenderTarget===!0),xe=ae(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,ie,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,J.__webglColorRenderbuffer[Ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),N(J.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),Fe(i.TEXTURE_CUBE_MAP,T);for(let Ce=0;Ce<6;Ce++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ne=0;Ne<T.mipmaps.length;Ne++)H(J.__webglFramebuffer[Ce][Ne],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Ne);else H(J.__webglFramebuffer[Ce],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0);u(T)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ke){for(let Ce=0,Ne=de.length;Ce<Ne;Ce++){let tt=de[Ce],O=n.get(tt);t.bindTexture(i.TEXTURE_2D,O.__webglTexture),Fe(i.TEXTURE_2D,tt),H(J.__webglFramebuffer,I,tt,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,0),u(tt)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let Ce=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ce=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ce,he.__webglTexture),Fe(Ce,T),T.mipmaps&&T.mipmaps.length>0)for(let Ne=0;Ne<T.mipmaps.length;Ne++)H(J.__webglFramebuffer[Ne],I,T,i.COLOR_ATTACHMENT0,Ce,Ne);else H(J.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,Ce,0);u(T)&&p(Ce),t.unbindTexture()}I.depthBuffer&&Z(I)}function G(I){let T=I.textures;for(let J=0,he=T.length;J<he;J++){let de=T[J];if(u(de)){let ue=S(I),ke=n.get(de).__webglTexture;t.bindTexture(ue,ke),p(ue),t.unbindTexture()}}}let ne=[],P=[];function ce(I){if(I.samples>0){if(te(I)===!1){let T=I.textures,J=I.width,he=I.height,de=i.COLOR_BUFFER_BIT,ue=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ke=n.get(I),Ce=T.length>1;if(Ce)for(let Ne=0;Ne<T.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ke.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let Ne=0;Ne<T.length;Ne++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(de|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(de|=i.STENCIL_BUFFER_BIT)),Ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ke.__webglColorRenderbuffer[Ne]);let tt=n.get(T[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,tt,0)}i.blitFramebuffer(0,0,J,he,0,0,J,he,de,i.NEAREST),l===!0&&(ne.length=0,P.length=0,ne.push(i.COLOR_ATTACHMENT0+Ne),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ne.push(ue),P.push(ue),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ce)for(let Ne=0;Ne<T.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,ke.__webglColorRenderbuffer[Ne]);let tt=n.get(T[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,tt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function ae(I){return Math.min(r.maxSamples,I.samples)}function te(I){let T=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function le(I){let T=o.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function Te(I,T){let J=I.colorSpace,he=I.format,de=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||J!==ji&&J!==pi&&(it.getTransfer(J)===ht?(he!==Cn||de!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),T}function _e(I){return typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame!="undefined"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=L,this.setTexture2D=q,this.setTexture2DArray=W,this.setTexture3D=j,this.setTextureCube=z,this.rebindTextures=re,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=Z,this.setupFrameBufferTexture=H,this.useMultisampledRTT=te}function qx(i,e){function t(n,r=pi){let s,o=it.getTransfer(r);if(n===Yn)return i.UNSIGNED_BYTE;if(n===il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lh)return i.BYTE;if(n===ch)return i.SHORT;if(n===ns)return i.UNSIGNED_SHORT;if(n===nl)return i.INT;if(n===Di)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===en)return i.HALF_FLOAT;if(n===uh)return i.ALPHA;if(n===fh)return i.RGB;if(n===Cn)return i.RGBA;if(n===dh)return i.LUMINANCE;if(n===ph)return i.LUMINANCE_ALPHA;if(n===Ji)return i.DEPTH_COMPONENT;if(n===Qi)return i.DEPTH_STENCIL;if(n===mh)return i.RED;if(n===sl)return i.RED_INTEGER;if(n===gh)return i.RG;if(n===ol)return i.RG_INTEGER;if(n===al)return i.RGBA_INTEGER;if(n===so||n===oo||n===ao||n===lo)if(o===ht)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===so)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ao)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===lo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===so)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ao)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===lo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ll||n===cl||n===hl||n===ul)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ll)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ul)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fl||n===dl||n===pl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===fl||n===dl)return o===ht?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===pl)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ml||n===gl||n===vl||n===_l||n===xl||n===yl||n===Ml||n===Sl||n===bl||n===El||n===wl||n===Tl||n===Al||n===Rl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ml)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gl)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vl)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_l)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xl)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yl)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ml)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sl)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bl)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===El)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wl)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tl)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Al)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rl)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===co||n===Cl||n===Pl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===co)return o===ht?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vh||n===Il||n===Ll||n===Dl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===co)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Il)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ll)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Yx={type:"move"},uo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let M of e.hand.values()){let u=t.getJointPose(M,n),p=this._getHandJoint(c,M);u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=u.radius),p.visible=u!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),m=.02,g=.005;c.inputState.pinching&&d>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Yx)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Zx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new hn,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mt({vertexShader:Zx,fragmentShader:Jx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new Qt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hh=class extends ci{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,m=null,g=null,M=new zh,u=t.getContextAttributes(),p=null,S=null,y=[],v=[],A=new me,b=null,R=new Ut;R.viewport=new ct;let E=new Ut;E.viewport=new ct;let _=[R,E],x=new Fa,w=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let B=y[ee];return B===void 0&&(B=new uo,y[ee]=B),B.getTargetRaySpace()},this.getControllerGrip=function(ee){let B=y[ee];return B===void 0&&(B=new uo,y[ee]=B),B.getGripSpace()},this.getHand=function(ee){let B=y[ee];return B===void 0&&(B=new uo,y[ee]=B),B.getHandSpace()};function F(ee){let B=v.indexOf(ee.inputSource);if(B===-1)return;let H=y[B];H!==void 0&&(H.update(ee.inputSource,ee.frame,c||o),H.dispatchEvent({type:ee.type,data:ee.inputSource}))}function U(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",q);for(let ee=0;ee<y.length;ee++){let B=v[ee];B!==null&&(v[ee]=null,y[ee].disconnect(B))}w=null,L=null,M.reset(),e.setRenderTarget(p),m=null,d=null,f=null,r=null,S=null,Le.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){s=ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(ee){if(r=ee,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",U),r.addEventListener("inputsourceschange",q),u.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(A),r.enabledFeatures!==void 0&&r.enabledFeatures.includes("layers")){let H=null,N=null,Y=null;u.depth&&(Y=u.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,H=u.stencil?Qi:Ji,N=u.stencil?hr:Di);let Z={colorFormat:t.RGBA8,depthFormat:Y,scaleFactor:s};f=new XRWebGLBinding(r,t),d=f.createProjectionLayer(Z),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Nt(d.textureWidth,d.textureHeight,{format:Cn,type:Yn,depthTexture:new Bs(d.textureWidth,d.textureHeight,N,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:u.stencil,colorSpace:e.outputColorSpace,samples:u.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{let H={antialias:u.antialias,alpha:!0,depth:u.depth,stencil:u.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,H),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new Nt(m.framebufferWidth,m.framebufferHeight,{format:Cn,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:u.stencil})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Le.setContext(r),Le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function q(ee){for(let B=0;B<ee.removed.length;B++){let H=ee.removed[B],N=v.indexOf(H);N>=0&&(v[N]=null,y[N].disconnect(H))}for(let B=0;B<ee.added.length;B++){let H=ee.added[B],N=v.indexOf(H);if(N===-1){for(let Z=0;Z<y.length;Z++)if(Z>=v.length){v.push(H),N=Z;break}else if(v[Z]===null){v[Z]=H,N=Z;break}if(N===-1)break}let Y=y[N];Y&&Y.connect(H)}}let W=new D,j=new D;function z(ee,B,H){W.setFromMatrixPosition(B.matrixWorld),j.setFromMatrixPosition(H.matrixWorld);let N=W.distanceTo(j),Y=B.projectionMatrix.elements,Z=H.projectionMatrix.elements,re=Y[14]/(Y[10]-1),ye=Y[14]/(Y[10]+1),G=(Y[9]+1)/Y[5],ne=(Y[9]-1)/Y[5],P=(Y[8]-1)/Y[0],ce=(Z[8]+1)/Z[0],ae=re*P,te=re*ce,le=N/(-P+ce),Te=le*-P;if(B.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(Te),ee.translateZ(le),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),Y[10]===-1)ee.projectionMatrix.copy(B.projectionMatrix),ee.projectionMatrixInverse.copy(B.projectionMatrixInverse);else{let _e=re+le,I=ye+le,T=ae-Te,J=te+(N-Te),he=G*ye/I*_e,de=ne*ye/I*_e;ee.projectionMatrix.makePerspective(T,J,he,de,_e,I),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function fe(ee,B){B===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(B.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(r===null)return;let B=ee.near,H=ee.far;M.texture!==null&&(M.depthNear>0&&(B=M.depthNear),M.depthFar>0&&(H=M.depthFar)),x.near=E.near=R.near=B,x.far=E.far=R.far=H,(w!==x.near||L!==x.far)&&(r.updateRenderState({depthNear:x.near,depthFar:x.far}),w=x.near,L=x.far),R.layers.mask=ee.layers.mask|2,E.layers.mask=ee.layers.mask|4,x.layers.mask=R.layers.mask|E.layers.mask;let N=ee.parent,Y=x.cameras;fe(x,N);for(let Z=0;Z<Y.length;Z++)fe(Y[Z],N);Y.length===2?z(x,R,E):x.projectionMatrix.copy(R.projectionMatrix),ve(ee,x,N)};function ve(ee,B,H){H===null?ee.matrix.copy(B.matrixWorld):(ee.matrix.copy(H.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(B.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(B.projectionMatrix),ee.projectionMatrixInverse.copy(B.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=er*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(ee){l=ee,d!==null&&(d.fixedFoveation=ee),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ee)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(x)};let Se=null;function Fe(ee,B){if(h=B.getViewerPose(c||o),g=B,h!==null){let H=h.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let N=!1;H.length!==x.cameras.length&&(x.cameras.length=0,N=!0);for(let Z=0;Z<H.length;Z++){let re=H[Z],ye=null;if(m!==null)ye=m.getViewport(re);else{let ne=f.getViewSubImage(d,re);ye=ne.viewport,Z===0&&(e.setRenderTargetTextures(S,ne.colorTexture,d.ignoreDepthValues?void 0:ne.depthStencilTexture),e.setRenderTarget(S))}let G=_[Z];G===void 0&&(G=new Ut,G.layers.enable(Z),G.viewport=new ct,_[Z]=G),G.matrix.fromArray(re.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(re.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(ye.x,ye.y,ye.width,ye.height),Z===0&&(x.matrix.copy(G.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),N===!0&&x.cameras.push(G)}let Y=r.enabledFeatures;if(Y&&Y.includes("depth-sensing")){let Z=f.getDepthInformation(H[0]);Z&&Z.isValid&&Z.texture&&M.init(e,Z,r.renderState)}}for(let H=0;H<y.length;H++){let N=v[H],Y=y[H];N!==null&&Y!==void 0&&Y.update(N,B,c||o)}Se&&Se(ee,B),B.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:B}),g=null}let Le=new xd;Le.setAnimationLoop(Fe),this.setAnimationLoop=function(ee){Se=ee},this.dispose=function(){}}},mr=new Kt,$x=new ut;function Kx(i,e){function t(u,p){u.matrixAutoUpdate===!0&&u.updateMatrix(),p.value.copy(u.matrix)}function n(u,p){p.color.getRGB(u.fogColor.value,bh(i)),p.isFog?(u.fogNear.value=p.near,u.fogFar.value=p.far):p.isFogExp2&&(u.fogDensity.value=p.density)}function r(u,p,S,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(u,p):p.isMeshToonMaterial?(s(u,p),f(u,p)):p.isMeshPhongMaterial?(s(u,p),h(u,p)):p.isMeshStandardMaterial?(s(u,p),d(u,p),p.isMeshPhysicalMaterial&&m(u,p,v)):p.isMeshMatcapMaterial?(s(u,p),g(u,p)):p.isMeshDepthMaterial?s(u,p):p.isMeshDistanceMaterial?(s(u,p),M(u,p)):p.isMeshNormalMaterial?s(u,p):p.isLineBasicMaterial?(o(u,p),p.isLineDashedMaterial&&a(u,p)):p.isPointsMaterial?l(u,p,S,y):p.isSpriteMaterial?c(u,p):p.isShadowMaterial?(u.color.value.copy(p.color),u.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(u,p){u.opacity.value=p.opacity,p.color&&u.diffuse.value.copy(p.color),p.emissive&&u.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(u.map.value=p.map,t(p.map,u.mapTransform)),p.alphaMap&&(u.alphaMap.value=p.alphaMap,t(p.alphaMap,u.alphaMapTransform)),p.bumpMap&&(u.bumpMap.value=p.bumpMap,t(p.bumpMap,u.bumpMapTransform),u.bumpScale.value=p.bumpScale,p.side===Ft&&(u.bumpScale.value*=-1)),p.normalMap&&(u.normalMap.value=p.normalMap,t(p.normalMap,u.normalMapTransform),u.normalScale.value.copy(p.normalScale),p.side===Ft&&u.normalScale.value.negate()),p.displacementMap&&(u.displacementMap.value=p.displacementMap,t(p.displacementMap,u.displacementMapTransform),u.displacementScale.value=p.displacementScale,u.displacementBias.value=p.displacementBias),p.emissiveMap&&(u.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,u.emissiveMapTransform)),p.specularMap&&(u.specularMap.value=p.specularMap,t(p.specularMap,u.specularMapTransform)),p.alphaTest>0&&(u.alphaTest.value=p.alphaTest);let S=e.get(p),y=S.envMap,v=S.envMapRotation;y&&(u.envMap.value=y,mr.copy(v),mr.x*=-1,mr.y*=-1,mr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(mr.y*=-1,mr.z*=-1),u.envMapRotation.value.setFromMatrix4($x.makeRotationFromEuler(mr)),u.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.reflectivity.value=p.reflectivity,u.ior.value=p.ior,u.refractionRatio.value=p.refractionRatio),p.lightMap&&(u.lightMap.value=p.lightMap,u.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,u.lightMapTransform)),p.aoMap&&(u.aoMap.value=p.aoMap,u.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,u.aoMapTransform))}function o(u,p){u.diffuse.value.copy(p.color),u.opacity.value=p.opacity,p.map&&(u.map.value=p.map,t(p.map,u.mapTransform))}function a(u,p){u.dashSize.value=p.dashSize,u.totalSize.value=p.dashSize+p.gapSize,u.scale.value=p.scale}function l(u,p,S,y){u.diffuse.value.copy(p.color),u.opacity.value=p.opacity,u.size.value=p.size*S,u.scale.value=y*.5,p.map&&(u.map.value=p.map,t(p.map,u.uvTransform)),p.alphaMap&&(u.alphaMap.value=p.alphaMap,t(p.alphaMap,u.alphaMapTransform)),p.alphaTest>0&&(u.alphaTest.value=p.alphaTest)}function c(u,p){u.diffuse.value.copy(p.color),u.opacity.value=p.opacity,u.rotation.value=p.rotation,p.map&&(u.map.value=p.map,t(p.map,u.mapTransform)),p.alphaMap&&(u.alphaMap.value=p.alphaMap,t(p.alphaMap,u.alphaMapTransform)),p.alphaTest>0&&(u.alphaTest.value=p.alphaTest)}function h(u,p){u.specular.value.copy(p.specular),u.shininess.value=Math.max(p.shininess,1e-4)}function f(u,p){p.gradientMap&&(u.gradientMap.value=p.gradientMap)}function d(u,p){u.metalness.value=p.metalness,p.metalnessMap&&(u.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,u.metalnessMapTransform)),u.roughness.value=p.roughness,p.roughnessMap&&(u.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,u.roughnessMapTransform)),p.envMap&&(u.envMapIntensity.value=p.envMapIntensity)}function m(u,p,S){u.ior.value=p.ior,p.sheen>0&&(u.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),u.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(u.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,u.sheenColorMapTransform)),p.sheenRoughnessMap&&(u.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,u.sheenRoughnessMapTransform))),p.clearcoat>0&&(u.clearcoat.value=p.clearcoat,u.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(u.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,u.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(u.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ft&&u.clearcoatNormalScale.value.negate())),p.dispersion>0&&(u.dispersion.value=p.dispersion),p.iridescence>0&&(u.iridescence.value=p.iridescence,u.iridescenceIOR.value=p.iridescenceIOR,u.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],u.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(u.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,u.iridescenceMapTransform)),p.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),p.transmission>0&&(u.transmission.value=p.transmission,u.transmissionSamplerMap.value=S.texture,u.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(u.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,u.transmissionMapTransform)),u.thickness.value=p.thickness,p.thicknessMap&&(u.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=p.attenuationDistance,u.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(u.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(u.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=p.specularIntensity,u.specularColor.value.copy(p.specularColor),p.specularColorMap&&(u.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,u.specularColorMapTransform)),p.specularIntensityMap&&(u.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,u.specularIntensityMapTransform))}function g(u,p){p.matcap&&(u.matcap.value=p.matcap)}function M(u,p){let S=e.get(p).light;u.referencePosition.value.setFromMatrixPosition(S.matrixWorld),u.nearDistance.value=S.shadow.camera.near,u.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Qx(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,y){let v=y.program;n.uniformBlockBinding(S,v)}function c(S,y){let v=r[S.id];v===void 0&&(g(S),v=h(S),r[S.id]=v,S.addEventListener("dispose",u));let A=y.program;n.updateUBOMapping(S,A);let b=e.render.frame;s[S.id]!==b&&(d(S),s[S.id]=b)}function h(S){let y=f();S.__bindingPointIndex=y;let v=i.createBuffer(),A=S.__size,b=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,A,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function f(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let y=r[S.id],v=S.uniforms,A=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let b=0,R=v.length;b<R;b++){let E=Array.isArray(v[b])?v[b]:[v[b]];for(let _=0,x=E.length;_<x;_++){let w=E[_];if(m(w,b,_,A)===!0){let L=w.__offset,F=Array.isArray(w.value)?w.value:[w.value],U=0;for(let q=0;q<F.length;q++){let W=F[q],j=M(W);typeof W=="number"||typeof W=="boolean"?(w.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,L+U,w.__data)):W.isMatrix3?(w.__data[0]=W.elements[0],w.__data[1]=W.elements[1],w.__data[2]=W.elements[2],w.__data[3]=0,w.__data[4]=W.elements[3],w.__data[5]=W.elements[4],w.__data[6]=W.elements[5],w.__data[7]=0,w.__data[8]=W.elements[6],w.__data[9]=W.elements[7],w.__data[10]=W.elements[8],w.__data[11]=0):(W.toArray(w.__data,U),U+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(S,y,v,A){let b=S.value,R=y+"_"+v;if(A[R]===void 0)return typeof b=="number"||typeof b=="boolean"?A[R]=b:A[R]=b.clone(),!0;{let E=A[R];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return A[R]=b,!0}else if(E.equals(b)===!1)return E.copy(b),!0}return!1}function g(S){let y=S.uniforms,v=0,A=16;for(let R=0,E=y.length;R<E;R++){let _=Array.isArray(y[R])?y[R]:[y[R]];for(let x=0,w=_.length;x<w;x++){let L=_[x],F=Array.isArray(L.value)?L.value:[L.value];for(let U=0,q=F.length;U<q;U++){let W=F[U],j=M(W),z=v%A,fe=z%j.boundary,ve=z+fe;v+=fe,ve!==0&&A-ve<j.storage&&(v+=A-ve),L.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=j.storage}}}let b=v%A;return b>0&&(v+=A-b),S.__size=v,S.__cache={},this}function M(S){let y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function u(S){let y=S.target;y.removeEventListener("dispose",u);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function p(){for(let S in r)i.deleteBuffer(r[S]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}var Ol=class{constructor(e={}){let{canvas:t=Hf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let g=new Uint32Array(4),M=new Int32Array(4),u=null,p=null,S=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ot,this.toneMapping=di,this.toneMappingExposure=1;let v=this,A=!1,b=0,R=0,E=null,_=-1,x=null,w=new ct,L=new ct,F=null,U=new Ue(0),q=0,W=t.width,j=t.height,z=1,fe=null,ve=null,Se=new ct(0,0,W,j),Fe=new ct(0,0,W,j),Le=!1,ee=new $r,B=!1,H=!1;this.transmissionResolutionScale=1;let N=new ut,Y=new ut,Z=new D,re=new ct,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},G=!1;function ne(){return E===null?z:1}let P=n;function ce(C,V){return t.getContext(C,V)}try{let C={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ba}`),t.addEventListener("webglcontextlost",oe,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),P===null){let V="webgl2";if(P=ce(V,C),P===null)throw ce(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ae,te,le,Te,_e,I,T,J,he,de,ue,ke,Ce,Ne,tt,O,ie,xe,Ee,Re,ze,ge,we,k;function pe(){ae=new m_(P),ae.init(),ge=new qx(P,ae),te=new c_(P,ae,e,ge),le=new Wx(P,ae),te.reverseDepthBuffer&&d&&le.buffers.depth.setReversed(!0),Te=new __(P),_e=new Ix,I=new Xx(P,ae,le,_e,te,ge,Te),T=new u_(v),J=new p_(v),he=new w0(P),we=new a_(P,he),de=new g_(P,he,Te,we),ue=new y_(P,de,he,Te),Ee=new x_(P,te,I),O=new h_(_e),ke=new Px(v,T,J,ae,te,we,O),Ce=new Kx(v,_e),Ne=new Dx,tt=new kx(ae),xe=new o_(v,T,J,le,ue,m,l),ie=new Gx(v,ue,te),k=new Qx(P,Te,te,le),Re=new l_(P,ae,Te),ze=new v_(P,ae,Te),Te.programs=ke.programs,v.capabilities=te,v.extensions=ae,v.properties=_e,v.renderLists=Ne,v.shadowMap=ie,v.state=le,v.info=Te}pe();let $=new Hh(v,P);this.xr=$,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let C=ae.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ae.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(C){C!==void 0&&(z=C,this.setSize(W,j,!1))},this.getSize=function(C){return C.set(W,j)},this.setSize=function(C,V,K=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=C,j=V,t.width=Math.floor(C*z),t.height=Math.floor(V*z),K===!0&&(t.style.width=C+"px",t.style.height=V+"px"),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(W*z,j*z).floor()},this.setDrawingBufferSize=function(C,V,K){W=C,j=V,z=K,t.width=Math.floor(C*K),t.height=Math.floor(V*K),this.setViewport(0,0,C,V)},this.getCurrentViewport=function(C){return C.copy(w)},this.getViewport=function(C){return C.copy(Se)},this.setViewport=function(C,V,K,Q){C.isVector4?Se.set(C.x,C.y,C.z,C.w):Se.set(C,V,K,Q),le.viewport(w.copy(Se).multiplyScalar(z).round())},this.getScissor=function(C){return C.copy(Fe)},this.setScissor=function(C,V,K,Q){C.isVector4?Fe.set(C.x,C.y,C.z,C.w):Fe.set(C,V,K,Q),le.scissor(L.copy(Fe).multiplyScalar(z).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(C){le.setScissorTest(Le=C)},this.setOpaqueSort=function(C){fe=C},this.setTransparentSort=function(C){ve=C},this.getClearColor=function(C){return C.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor.apply(xe,arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha.apply(xe,arguments)},this.clear=function(C=!0,V=!0,K=!0){let Q=0;if(C){let X=!1;if(E!==null){let Me=E.texture.format;X=Me===al||Me===ol||Me===sl}if(X){let Me=E.texture.type,De=Me===Yn||Me===Di||Me===ns||Me===hr||Me===il||Me===rl,Be=xe.getClearColor(),Oe=xe.getClearAlpha(),Xe=Be.r,qe=Be.g,He=Be.b;De?(g[0]=Xe,g[1]=qe,g[2]=He,g[3]=Oe,P.clearBufferuiv(P.COLOR,0,g)):(M[0]=Xe,M[1]=qe,M[2]=He,M[3]=Oe,P.clearBufferiv(P.COLOR,0,M))}else Q|=P.COLOR_BUFFER_BIT}V&&(Q|=P.DEPTH_BUFFER_BIT),K&&(Q|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",oe,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),xe.dispose(),Ne.dispose(),tt.dispose(),_e.dispose(),T.dispose(),J.dispose(),ue.dispose(),we.dispose(),k.dispose(),ke.dispose(),$.dispose(),$.removeEventListener("sessionstart",wu),$.removeEventListener("sessionend",Tu),Gi.stop()};function oe(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let C=Te.autoReset,V=ie.enabled,K=ie.autoUpdate,Q=ie.needsUpdate,X=ie.type;pe(),Te.autoReset=C,ie.enabled=V,ie.autoUpdate=K,ie.needsUpdate=Q,ie.type=X}function Ae(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ve(C){let V=C.target;V.removeEventListener("dispose",Ve),bt(V)}function bt(C){Zt(C),_e.remove(C)}function Zt(C){let V=_e.get(C).programs;V!==void 0&&(V.forEach(function(K){ke.releaseProgram(K)}),C.isShaderMaterial&&ke.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,K,Q,X,Me){V===null&&(V=ye);let De=X.isMesh&&X.matrixWorld.determinant()<0,Be=Zp(C,V,K,Q,X);le.setMaterial(Q,De);let Oe=K.index,Xe=1;if(Q.wireframe===!0){if(Oe=de.getWireframeAttribute(K),Oe===void 0)return;Xe=2}let qe=K.drawRange,He=K.attributes.position,ot=qe.start*Xe,dt=(qe.start+qe.count)*Xe;Me!==null&&(ot=Math.max(ot,Me.start*Xe),dt=Math.min(dt,(Me.start+Me.count)*Xe)),Oe!==null?(ot=Math.max(ot,0),dt=Math.min(dt,Oe.count)):He!=null&&(ot=Math.max(ot,0),dt=Math.min(dt,He.count));let Lt=dt-ot;if(Lt<0||Lt===1/0)return;we.setup(X,Q,Be,K,Oe);let Ct,lt=Re;if(Oe!==null&&(Ct=he.get(Oe),lt=ze,lt.setIndex(Ct)),X.isMesh)Q.wireframe===!0?(le.setLineWidth(Q.wireframeLinewidth*ne()),lt.setMode(P.LINES)):lt.setMode(P.TRIANGLES);else if(X.isLine){let Ge=Q.linewidth;Ge===void 0&&(Ge=1),le.setLineWidth(Ge*ne()),X.isLineSegments?lt.setMode(P.LINES):X.isLineLoop?lt.setMode(P.LINE_LOOP):lt.setMode(P.LINE_STRIP)}else X.isPoints?lt.setMode(P.POINTS):X.isSprite&&lt.setMode(P.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)lt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))lt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ge=X._multiDrawStarts,Yt=X._multiDrawCounts,pt=X._multiDrawCount,Dn=Oe?he.get(Oe).bytesPerElement:1,Lr=_e.get(Q).currentProgram.getUniforms();for(let fn=0;fn<pt;fn++)Lr.setValue(P,"_gl_DrawID",fn),lt.render(Ge[fn]/Dn,Yt[fn])}else if(X.isInstancedMesh)lt.renderInstances(ot,Lt,X.count);else if(K.isInstancedBufferGeometry){let Ge=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Yt=Math.min(K.instanceCount,Ge);lt.renderInstances(ot,Lt,Yt)}else lt.render(ot,Lt)};function vt(C,V,K){C.transparent===!0&&C.side===kt&&C.forceSinglePass===!1?(C.side=Ft,C.needsUpdate=!0,ko(C,V,K),C.side=li,C.needsUpdate=!0,ko(C,V,K),C.side=kt):ko(C,V,K)}this.compile=function(C,V,K=null){K===null&&(K=C),p=tt.get(K),p.init(V),y.push(p),K.traverseVisible(function(X){X.isLight&&X.layers.test(V.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),C!==K&&C.traverseVisible(function(X){X.isLight&&X.layers.test(V.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();let Q=new Set;return C.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Me=X.material;if(Me)if(Array.isArray(Me))for(let De=0;De<Me.length;De++){let Be=Me[De];vt(Be,K,X),Q.add(Be)}else vt(Me,K,X),Q.add(Me)}),y.pop(),p=null,Q},this.compileAsync=function(C,V,K=null){let Q=this.compile(C,V,K);return new Promise(X=>{function Me(){if(Q.forEach(function(De){_e.get(De).currentProgram.isReady()&&Q.delete(De)}),Q.size===0){X(C);return}setTimeout(Me,10)}ae.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Ln=null;function ei(C){Ln&&Ln(C)}function wu(){Gi.stop()}function Tu(){Gi.start()}let Gi=new xd;Gi.setAnimationLoop(ei),typeof self!="undefined"&&Gi.setContext(self),this.setAnimationLoop=function(C){Ln=C,$.setAnimationLoop(C),C===null?Gi.stop():Gi.start()},$.addEventListener("sessionstart",wu),$.addEventListener("sessionend",Tu),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(V),V=$.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,V,E),p=tt.get(C,y.length),p.init(V),y.push(p),Y.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),ee.setFromProjectionMatrix(Y),H=this.localClippingEnabled,B=O.init(this.clippingPlanes,H),u=Ne.get(C,S.length),u.init(),S.push(u),$.enabled===!0&&$.isPresenting===!0){let Me=v.xr.getDepthSensingMesh();Me!==null&&gc(Me,V,-1/0,v.sortObjects)}gc(C,V,0,v.sortObjects),u.finish(),v.sortObjects===!0&&u.sort(fe,ve),G=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,G&&xe.addToRenderList(u,C),this.info.render.frame++,B===!0&&O.beginShadows();let K=p.state.shadowsArray;ie.render(K,C,V),B===!0&&O.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=u.opaque,X=u.transmissive;if(p.setupLights(),V.isArrayCamera){let Me=V.cameras;if(X.length>0)for(let De=0,Be=Me.length;De<Be;De++){let Oe=Me[De];Ru(Q,X,C,Oe)}G&&xe.render(C);for(let De=0,Be=Me.length;De<Be;De++){let Oe=Me[De];Au(u,C,Oe,Oe.viewport)}}else X.length>0&&Ru(Q,X,C,V),G&&xe.render(C),Au(u,C,V);E!==null&&R===0&&(I.updateMultisampleRenderTarget(E),I.updateRenderTargetMipmap(E)),C.isScene===!0&&C.onAfterRender(v,C,V),we.resetDefaultState(),_=-1,x=null,y.pop(),y.length>0?(p=y[y.length-1],B===!0&&O.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?u=S[S.length-1]:u=null};function gc(C,V,K,Q){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)K=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||ee.intersectsSprite(C)){Q&&re.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Y);let De=ue.update(C),Be=C.material;Be.visible&&u.push(C,De,Be,K,re.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||ee.intersectsObject(C))){let De=ue.update(C),Be=C.material;if(Q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),re.copy(C.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),re.copy(De.boundingSphere.center)),re.applyMatrix4(C.matrixWorld).applyMatrix4(Y)),Array.isArray(Be)){let Oe=De.groups;for(let Xe=0,qe=Oe.length;Xe<qe;Xe++){let He=Oe[Xe],ot=Be[He.materialIndex];ot&&ot.visible&&u.push(C,De,ot,K,re.z,He)}}else Be.visible&&u.push(C,De,Be,K,re.z,null)}}let Me=C.children;for(let De=0,Be=Me.length;De<Be;De++)gc(Me[De],V,K,Q)}function Au(C,V,K,Q){let X=C.opaque,Me=C.transmissive,De=C.transparent;p.setupLightsView(K),B===!0&&O.setGlobalState(v.clippingPlanes,K),Q&&le.viewport(w.copy(Q)),X.length>0&&Oo(X,V,K),Me.length>0&&Oo(Me,V,K),De.length>0&&Oo(De,V,K),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function Ru(C,V,K,Q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Q.id]===void 0&&(p.state.transmissionRenderTarget[Q.id]=new Nt(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?en:Yn,minFilter:Li,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));let Me=p.state.transmissionRenderTarget[Q.id],De=Q.viewport||w;Me.setSize(De.z*v.transmissionResolutionScale,De.w*v.transmissionResolutionScale);let Be=v.getRenderTarget();v.setRenderTarget(Me),v.getClearColor(U),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),G&&xe.render(K);let Oe=v.toneMapping;v.toneMapping=di;let Xe=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),p.setupLightsView(Q),B===!0&&O.setGlobalState(v.clippingPlanes,Q),Oo(C,K,Q),I.updateMultisampleRenderTarget(Me),I.updateRenderTargetMipmap(Me),ae.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let He=0,ot=V.length;He<ot;He++){let dt=V[He],Lt=dt.object,Ct=dt.geometry,lt=dt.material,Ge=dt.group;if(lt.side===kt&&Lt.layers.test(Q.layers)){let Yt=lt.side;lt.side=Ft,lt.needsUpdate=!0,Cu(Lt,K,Q,Ct,lt,Ge),lt.side=Yt,lt.needsUpdate=!0,qe=!0}}qe===!0&&(I.updateMultisampleRenderTarget(Me),I.updateRenderTargetMipmap(Me))}v.setRenderTarget(Be),v.setClearColor(U,q),Xe!==void 0&&(Q.viewport=Xe),v.toneMapping=Oe}function Oo(C,V,K){let Q=V.isScene===!0?V.overrideMaterial:null;for(let X=0,Me=C.length;X<Me;X++){let De=C[X],Be=De.object,Oe=De.geometry,Xe=Q===null?De.material:Q,qe=De.group;Be.layers.test(K.layers)&&Cu(Be,V,K,Oe,Xe,qe)}}function Cu(C,V,K,Q,X,Me){C.onBeforeRender(v,V,K,Q,X,Me),C.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),X.onBeforeRender(v,V,K,Q,C,Me),X.transparent===!0&&X.side===kt&&X.forceSinglePass===!1?(X.side=Ft,X.needsUpdate=!0,v.renderBufferDirect(K,V,Q,X,C,Me),X.side=li,X.needsUpdate=!0,v.renderBufferDirect(K,V,Q,X,C,Me),X.side=kt):v.renderBufferDirect(K,V,Q,X,C,Me),C.onAfterRender(v,V,K,Q,X,Me)}function ko(C,V,K){V.isScene!==!0&&(V=ye);let Q=_e.get(C),X=p.state.lights,Me=p.state.shadowsArray,De=X.state.version,Be=ke.getParameters(C,X.state,Me,V,K),Oe=ke.getProgramCacheKey(Be),Xe=Q.programs;Q.environment=C.isMeshStandardMaterial?V.environment:null,Q.fog=V.fog,Q.envMap=(C.isMeshStandardMaterial?J:T).get(C.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&C.envMap===null?V.environmentRotation:C.envMapRotation,Xe===void 0&&(C.addEventListener("dispose",Ve),Xe=new Map,Q.programs=Xe);let qe=Xe.get(Oe);if(qe!==void 0){if(Q.currentProgram===qe&&Q.lightsStateVersion===De)return Iu(C,Be),qe}else Be.uniforms=ke.getUniforms(C),C.onBeforeCompile(Be,v),qe=ke.acquireProgram(Be,Oe),Xe.set(Oe,qe),Q.uniforms=Be.uniforms;let He=Q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(He.clippingPlanes=O.uniform),Iu(C,Be),Q.needsLights=$p(C),Q.lightsStateVersion=De,Q.needsLights&&(He.ambientLightColor.value=X.state.ambient,He.lightProbe.value=X.state.probe,He.directionalLights.value=X.state.directional,He.directionalLightShadows.value=X.state.directionalShadow,He.spotLights.value=X.state.spot,He.spotLightShadows.value=X.state.spotShadow,He.rectAreaLights.value=X.state.rectArea,He.ltc_1.value=X.state.rectAreaLTC1,He.ltc_2.value=X.state.rectAreaLTC2,He.pointLights.value=X.state.point,He.pointLightShadows.value=X.state.pointShadow,He.hemisphereLights.value=X.state.hemi,He.directionalShadowMap.value=X.state.directionalShadowMap,He.directionalShadowMatrix.value=X.state.directionalShadowMatrix,He.spotShadowMap.value=X.state.spotShadowMap,He.spotLightMatrix.value=X.state.spotLightMatrix,He.spotLightMap.value=X.state.spotLightMap,He.pointShadowMap.value=X.state.pointShadowMap,He.pointShadowMatrix.value=X.state.pointShadowMatrix),Q.currentProgram=qe,Q.uniformsList=null,qe}function Pu(C){if(C.uniformsList===null){let V=C.currentProgram.getUniforms();C.uniformsList=ss.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function Iu(C,V){let K=_e.get(C);K.outputColorSpace=V.outputColorSpace,K.batching=V.batching,K.batchingColor=V.batchingColor,K.instancing=V.instancing,K.instancingColor=V.instancingColor,K.instancingMorph=V.instancingMorph,K.skinning=V.skinning,K.morphTargets=V.morphTargets,K.morphNormals=V.morphNormals,K.morphColors=V.morphColors,K.morphTargetsCount=V.morphTargetsCount,K.numClippingPlanes=V.numClippingPlanes,K.numIntersection=V.numClipIntersection,K.vertexAlphas=V.vertexAlphas,K.vertexTangents=V.vertexTangents,K.toneMapping=V.toneMapping}function Zp(C,V,K,Q,X){V.isScene!==!0&&(V=ye),I.resetTextureUnits();let Me=V.fog,De=Q.isMeshStandardMaterial?V.environment:null,Be=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:ji,Oe=(Q.isMeshStandardMaterial?J:T).get(Q.envMap||De),Xe=Q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,qe=!!K.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),He=!!K.morphAttributes.position,ot=!!K.morphAttributes.normal,dt=!!K.morphAttributes.color,Lt=di;Q.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Lt=v.toneMapping);let Ct=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,lt=Ct!==void 0?Ct.length:0,Ge=_e.get(Q),Yt=p.state.lights;if(B===!0&&(H===!0||C!==x)){let sn=C===x&&Q.id===_;O.setState(Q,C,sn)}let pt=!1;Q.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==Yt.state.version||Ge.outputColorSpace!==Be||X.isBatchedMesh&&Ge.batching===!1||!X.isBatchedMesh&&Ge.batching===!0||X.isBatchedMesh&&Ge.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Ge.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Ge.instancing===!1||!X.isInstancedMesh&&Ge.instancing===!0||X.isSkinnedMesh&&Ge.skinning===!1||!X.isSkinnedMesh&&Ge.skinning===!0||X.isInstancedMesh&&Ge.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ge.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ge.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ge.instancingMorph===!1&&X.morphTexture!==null||Ge.envMap!==Oe||Q.fog===!0&&Ge.fog!==Me||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==O.numPlanes||Ge.numIntersection!==O.numIntersection)||Ge.vertexAlphas!==Xe||Ge.vertexTangents!==qe||Ge.morphTargets!==He||Ge.morphNormals!==ot||Ge.morphColors!==dt||Ge.toneMapping!==Lt||Ge.morphTargetsCount!==lt)&&(pt=!0):(pt=!0,Ge.__version=Q.version);let Dn=Ge.currentProgram;pt===!0&&(Dn=ko(Q,V,X));let Lr=!1,fn=!1,vs=!1,Tt=Dn.getUniforms(),Sn=Ge.uniforms;if(le.useProgram(Dn.program)&&(Lr=!0,fn=!0,vs=!0),Q.id!==_&&(_=Q.id,fn=!0),Lr||x!==C){le.buffers.depth.getReversed()?(N.copy(C.projectionMatrix),Vf(N),Wf(N),Tt.setValue(P,"projectionMatrix",N)):Tt.setValue(P,"projectionMatrix",C.projectionMatrix),Tt.setValue(P,"viewMatrix",C.matrixWorldInverse);let cn=Tt.map.cameraPosition;cn!==void 0&&cn.setValue(P,Z.setFromMatrixPosition(C.matrixWorld)),te.logarithmicDepthBuffer&&Tt.setValue(P,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Tt.setValue(P,"isOrthographic",C.isOrthographicCamera===!0),x!==C&&(x=C,fn=!0,vs=!0)}if(X.isSkinnedMesh){Tt.setOptional(P,X,"bindMatrix"),Tt.setOptional(P,X,"bindMatrixInverse");let sn=X.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Tt.setValue(P,"boneTexture",sn.boneTexture,I))}X.isBatchedMesh&&(Tt.setOptional(P,X,"batchingTexture"),Tt.setValue(P,"batchingTexture",X._matricesTexture,I),Tt.setOptional(P,X,"batchingIdTexture"),Tt.setValue(P,"batchingIdTexture",X._indirectTexture,I),Tt.setOptional(P,X,"batchingColorTexture"),X._colorsTexture!==null&&Tt.setValue(P,"batchingColorTexture",X._colorsTexture,I));let bn=K.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&Ee.update(X,K,Dn),(fn||Ge.receiveShadow!==X.receiveShadow)&&(Ge.receiveShadow=X.receiveShadow,Tt.setValue(P,"receiveShadow",X.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Sn.envMap.value=Oe,Sn.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&V.environment!==null&&(Sn.envMapIntensity.value=V.environmentIntensity),fn&&(Tt.setValue(P,"toneMappingExposure",v.toneMappingExposure),Ge.needsLights&&Jp(Sn,vs),Me&&Q.fog===!0&&Ce.refreshFogUniforms(Sn,Me),Ce.refreshMaterialUniforms(Sn,Q,z,j,p.state.transmissionRenderTarget[C.id]),ss.upload(P,Pu(Ge),Sn,I)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(ss.upload(P,Pu(Ge),Sn,I),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Tt.setValue(P,"center",X.center),Tt.setValue(P,"modelViewMatrix",X.modelViewMatrix),Tt.setValue(P,"normalMatrix",X.normalMatrix),Tt.setValue(P,"modelMatrix",X.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let sn=Q.uniformsGroups;for(let cn=0,vc=sn.length;cn<vc;cn++){let Vi=sn[cn];k.update(Vi,Dn),k.bind(Vi,Dn)}}return Dn}function Jp(C,V){C.ambientLightColor.needsUpdate=V,C.lightProbe.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function $p(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(C,V,K){_e.get(C.texture).__webglTexture=V,_e.get(C.depthTexture).__webglTexture=K;let Q=_e.get(C);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=K===void 0,Q.__autoAllocateDepthBuffer||ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,V){let K=_e.get(C);K.__webglFramebuffer=V,K.__useDefaultFramebuffer=V===void 0};let Kp=P.createFramebuffer();this.setRenderTarget=function(C,V=0,K=0){E=C,b=V,R=K;let Q=!0,X=null,Me=!1,De=!1;if(C){let Oe=_e.get(C);if(Oe.__useDefaultFramebuffer!==void 0)le.bindFramebuffer(P.FRAMEBUFFER,null),Q=!1;else if(Oe.__webglFramebuffer===void 0)I.setupRenderTarget(C);else if(Oe.__hasExternalTextures)I.rebindTextures(C,_e.get(C.texture).__webglTexture,_e.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let He=C.depthTexture;if(Oe.__boundDepthTexture!==He){if(He!==null&&_e.has(He)&&(C.width!==He.image.width||C.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(C)}}let Xe=C.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(De=!0);let qe=_e.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(qe[V])?X=qe[V][K]:X=qe[V],Me=!0):C.samples>0&&I.useMultisampledRTT(C)===!1?X=_e.get(C).__webglMultisampledFramebuffer:Array.isArray(qe)?X=qe[K]:X=qe,w.copy(C.viewport),L.copy(C.scissor),F=C.scissorTest}else w.copy(Se).multiplyScalar(z).floor(),L.copy(Fe).multiplyScalar(z).floor(),F=Le;if(K!==0&&(X=Kp),le.bindFramebuffer(P.FRAMEBUFFER,X)&&Q&&le.drawBuffers(C,X),le.viewport(w),le.scissor(L),le.setScissorTest(F),Me){let Oe=_e.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+V,Oe.__webglTexture,K)}else if(De){let Oe=_e.get(C.texture),Xe=V;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Oe.__webglTexture,K,Xe)}else if(C!==null&&K!==0){let Oe=_e.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Oe.__webglTexture,K)}_=-1},this.readRenderTargetPixels=function(C,V,K,Q,X,Me,De){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=_e.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&De!==void 0&&(Be=Be[De]),Be){le.bindFramebuffer(P.FRAMEBUFFER,Be);try{let Oe=C.texture,Xe=Oe.format,qe=Oe.type;if(!te.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-Q&&K>=0&&K<=C.height-X&&P.readPixels(V,K,Q,X,ge.convert(Xe),ge.convert(qe),Me)}finally{let Oe=E!==null?_e.get(E).__webglFramebuffer:null;le.bindFramebuffer(P.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(C,V,K,Q,X,Me,De){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=_e.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&De!==void 0&&(Be=Be[De]),Be){let Oe=C.texture,Xe=Oe.format,qe=Oe.type;if(!te.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=C.width-Q&&K>=0&&K<=C.height-X){le.bindFramebuffer(P.FRAMEBUFFER,Be);let He=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,He),P.bufferData(P.PIXEL_PACK_BUFFER,Me.byteLength,P.STREAM_READ),P.readPixels(V,K,Q,X,ge.convert(Xe),ge.convert(qe),0);let ot=E!==null?_e.get(E).__webglFramebuffer:null;le.bindFramebuffer(P.FRAMEBUFFER,ot);let dt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Gf(P,dt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,He),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Me),P.deleteBuffer(He),P.deleteSync(dt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,V=null,K=0){C.isTexture!==!0&&(fr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,C=arguments[1]);let Q=Math.pow(2,-K),X=Math.floor(C.image.width*Q),Me=Math.floor(C.image.height*Q),De=V!==null?V.x:0,Be=V!==null?V.y:0;I.setTexture2D(C,0),P.copyTexSubImage2D(P.TEXTURE_2D,K,0,0,De,Be,X,Me),le.unbindTexture()};let Qp=P.createFramebuffer(),jp=P.createFramebuffer();this.copyTextureToTexture=function(C,V,K=null,Q=null,X=0,Me=null){C.isTexture!==!0&&(fr("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,C=arguments[1],V=arguments[2],Me=arguments[3]||0,K=null),Me===null&&(X!==0?(fr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Me=X,X=0):Me=0);let De,Be,Oe,Xe,qe,He,ot,dt,Lt,Ct=C.isCompressedTexture?C.mipmaps[Me]:C.image;if(K!==null)De=K.max.x-K.min.x,Be=K.max.y-K.min.y,Oe=K.isBox3?K.max.z-K.min.z:1,Xe=K.min.x,qe=K.min.y,He=K.isBox3?K.min.z:0;else{let bn=Math.pow(2,-X);De=Math.floor(Ct.width*bn),Be=Math.floor(Ct.height*bn),C.isDataArrayTexture?Oe=Ct.depth:C.isData3DTexture?Oe=Math.floor(Ct.depth*bn):Oe=1,Xe=0,qe=0,He=0}Q!==null?(ot=Q.x,dt=Q.y,Lt=Q.z):(ot=0,dt=0,Lt=0);let lt=ge.convert(V.format),Ge=ge.convert(V.type),Yt;V.isData3DTexture?(I.setTexture3D(V,0),Yt=P.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(I.setTexture2DArray(V,0),Yt=P.TEXTURE_2D_ARRAY):(I.setTexture2D(V,0),Yt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,V.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,V.unpackAlignment);let pt=P.getParameter(P.UNPACK_ROW_LENGTH),Dn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Lr=P.getParameter(P.UNPACK_SKIP_PIXELS),fn=P.getParameter(P.UNPACK_SKIP_ROWS),vs=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ct.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ct.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Xe),P.pixelStorei(P.UNPACK_SKIP_ROWS,qe),P.pixelStorei(P.UNPACK_SKIP_IMAGES,He);let Tt=C.isDataArrayTexture||C.isData3DTexture,Sn=V.isDataArrayTexture||V.isData3DTexture;if(C.isDepthTexture){let bn=_e.get(C),sn=_e.get(V),cn=_e.get(bn.__renderTarget),vc=_e.get(sn.__renderTarget);le.bindFramebuffer(P.READ_FRAMEBUFFER,cn.__webglFramebuffer),le.bindFramebuffer(P.DRAW_FRAMEBUFFER,vc.__webglFramebuffer);for(let Vi=0;Vi<Oe;Vi++)Tt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,_e.get(C).__webglTexture,X,He+Vi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,_e.get(V).__webglTexture,Me,Lt+Vi)),P.blitFramebuffer(Xe,qe,De,Be,ot,dt,De,Be,P.DEPTH_BUFFER_BIT,P.NEAREST);le.bindFramebuffer(P.READ_FRAMEBUFFER,null),le.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(X!==0||C.isRenderTargetTexture||_e.has(C)){let bn=_e.get(C),sn=_e.get(V);le.bindFramebuffer(P.READ_FRAMEBUFFER,Qp),le.bindFramebuffer(P.DRAW_FRAMEBUFFER,jp);for(let cn=0;cn<Oe;cn++)Tt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,bn.__webglTexture,X,He+cn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,bn.__webglTexture,X),Sn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,sn.__webglTexture,Me,Lt+cn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,sn.__webglTexture,Me),X!==0?P.blitFramebuffer(Xe,qe,De,Be,ot,dt,De,Be,P.COLOR_BUFFER_BIT,P.NEAREST):Sn?P.copyTexSubImage3D(Yt,Me,ot,dt,Lt+cn,Xe,qe,De,Be):P.copyTexSubImage2D(Yt,Me,ot,dt,Xe,qe,De,Be);le.bindFramebuffer(P.READ_FRAMEBUFFER,null),le.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Sn?C.isDataTexture||C.isData3DTexture?P.texSubImage3D(Yt,Me,ot,dt,Lt,De,Be,Oe,lt,Ge,Ct.data):V.isCompressedArrayTexture?P.compressedTexSubImage3D(Yt,Me,ot,dt,Lt,De,Be,Oe,lt,Ct.data):P.texSubImage3D(Yt,Me,ot,dt,Lt,De,Be,Oe,lt,Ge,Ct):C.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Me,ot,dt,De,Be,lt,Ge,Ct.data):C.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Me,ot,dt,Ct.width,Ct.height,lt,Ct.data):P.texSubImage2D(P.TEXTURE_2D,Me,ot,dt,De,Be,lt,Ge,Ct);P.pixelStorei(P.UNPACK_ROW_LENGTH,pt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Dn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Lr),P.pixelStorei(P.UNPACK_SKIP_ROWS,fn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,vs),Me===0&&V.generateMipmaps&&P.generateMipmap(Yt),le.unbindTexture()},this.copyTextureToTexture3D=function(C,V,K=null,Q=null,X=0){return C.isTexture!==!0&&(fr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,Q=arguments[1]||null,C=arguments[2],V=arguments[3],X=arguments[4]||0),fr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,V,K,Q,X)},this.initRenderTarget=function(C){_e.get(C).__webglFramebuffer===void 0&&I.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?I.setTextureCube(C,0):C.isData3DTexture?I.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?I.setTexture2DArray(C,0):I.setTexture2D(C,0),le.unbindTexture()},this.resetState=function(){b=0,R=0,E=null,le.reset(),we.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var Fp=am(Ad());var zl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var gn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},jx=new ar(-1,1,1,-1,0,1),Vh=class extends xt{constructor(){super(),this.setAttribute("position",new et([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new et([0,2,0,0,2,0],2))}},ey=new Vh,Ui=class{constructor(e){this._mesh=new Je(ey,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,jx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ls=class extends gn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof mt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Hn.clone(e.uniforms),this.material=new mt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ui(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var fo=class extends gn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},Hl=class extends gn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Gl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new me);this._width=n.width,this._height=n.height,t=new Nt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:en}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ls(zl),this.copyPass.material.blending=zn,this.clock=new to}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let r=0,s=this.passes.length;r<s;r++){let o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}fo!==void 0&&(o instanceof fo?n=!0:o instanceof Hl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new me);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Vl=class extends gn{constructor(e,t,n=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ue}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}};var Rd={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ue(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var cs=class i extends gn{constructor(e,t,n,r){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=r,this.resolution=e!==void 0?new me(e.x,e.y):new me(256,256),this.clearColor=new Ue(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Nt(s,o,{type:en}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let d=new Nt(s,o,{type:en});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let m=new Nt(s,o,{type:en});m.texture.name="UnrealBloomPass.v"+f,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),s=Math.round(s/2),o=Math.round(o/2)}let a=Rd;this.highPassUniforms=Hn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new mt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new me(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=zl;this.copyUniforms=Hn.clone(h.uniforms),this.blendMaterial=new mt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:fi,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ue,this.oldClearAlpha=1,this.basic=new Xt,this.fsQuad=new Ui(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,r),this.renderTargetsVertical[s].setSize(n,r),this.separableBlurMaterials[s].uniforms.invSize.value=new me(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(e,t,n,r,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeparableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new mt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new me(.5,.5)},direction:{value:new me(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new mt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};cs.BlurDirectionX=new me(1,0);cs.BlurDirectionY=new me(0,1);var Cd={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Wl=class extends gn{constructor(){super();let e=Cd;this.uniforms=Hn.clone(e.uniforms),this.material=new Js({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Ui(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},it.getTransfer(this._outputColorSpace)===ht&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Za?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ja?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===$a?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ts?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ka?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Qa&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var po=class i extends Je{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new Ut;let n=this,r=t.color!==void 0?new Ue(t.color):new Ue(8355711),s=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new an,f=new D,d=new D,m=new D,g=new ut,M=new D(0,0,-1),u=new ct,p=new D,S=new D,y=new ct,v=new ut,A=this.camera,b=new Nt(s,o,{samples:c,type:en}),R=new mt({name:l.name!==void 0?l.name:"unspecified",uniforms:Hn.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});R.uniforms.tDiffuse.value=b.texture,R.uniforms.color.value=r,R.uniforms.textureMatrix.value=v,this.material=R,this.onBeforeRender=function(E,_,x){if(d.setFromMatrixPosition(n.matrixWorld),m.setFromMatrixPosition(x.matrixWorld),g.extractRotation(n.matrixWorld),f.set(0,0,1),f.applyMatrix4(g),p.subVectors(d,m),p.dot(f)>0)return;p.reflect(f).negate(),p.add(d),g.extractRotation(x.matrixWorld),M.set(0,0,-1),M.applyMatrix4(g),M.add(m),S.subVectors(d,M),S.reflect(f).negate(),S.add(d),A.position.copy(p),A.up.set(0,1,0),A.up.applyMatrix4(g),A.up.reflect(f),A.lookAt(S),A.far=x.far,A.updateMatrixWorld(),A.projectionMatrix.copy(x.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(A.projectionMatrix),v.multiply(A.matrixWorldInverse),v.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(f,d),h.applyMatrix4(A.matrixWorldInverse),u.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let w=A.projectionMatrix;y.x=(Math.sign(u.x)+w.elements[8])/w.elements[0],y.y=(Math.sign(u.y)+w.elements[9])/w.elements[5],y.z=-1,y.w=(1+w.elements[10])/w.elements[14],u.multiplyScalar(2/u.dot(y)),w.elements[2]=u.x,w.elements[6]=u.y,w.elements[10]=u.z+1-a,w.elements[14]=u.w,n.visible=!1;let L=E.getRenderTarget(),F=E.xr.enabled,U=E.shadowMap.autoUpdate;E.xr.enabled=!1,E.shadowMap.autoUpdate=!1,E.setRenderTarget(b),E.state.buffers.depth.setMask(!0),E.autoClear===!1&&E.clear(),E.render(_,A),E.xr.enabled=F,E.shadowMap.autoUpdate=U,E.setRenderTarget(L);let q=x.viewport;q!==void 0&&E.state.viewport(q),n.visible=!0},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),n.material.dispose()}}};po.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function ln(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function Wh(i,e,t,n,r,s){if(i.roundRect){i.roundRect(e,t,n,r,s);return}let o=Math.min(s,n/2,r/2);i.moveTo(e+o,t),i.arcTo(e+n,t,e+n,t+r,o),i.arcTo(e+n,t+r,e,t+r,o),i.arcTo(e,t+r,e,t,o),i.arcTo(e,t,e+n,t,o),i.closePath()}function hs(i){let e=i>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function Xl(i,e,t,n){let r=ln(i,i),s=r.getContext("2d"),o=hs(e);s.imageSmoothingEnabled=!0,s.imageSmoothingQuality="high";for(let a=0;a<n;a++){let l=t*2**a,c=ln(l,l),h=c.getContext("2d"),f=h.createImageData(l,l);for(let d=0;d<l*l;d++){let m=Math.floor(o()*256);f.data[d*4]=f.data[d*4+1]=f.data[d*4+2]=m,f.data[d*4+3]=255}h.putImageData(f,0,0),s.globalAlpha=a===0?1:1/(a+1.4),s.drawImage(c,0,0,i,i)}return s.globalAlpha=1,r}function ql(i,e){let{width:t,height:n}=i,r=i.getContext("2d").getImageData(0,0,t,n).data,s=ln(t,n),o=s.getContext("2d"),a=o.createImageData(t,n),l=(c,h)=>r[((h+n)%n*t+(c+t)%t)*4]/255;for(let c=0;c<n;c++)for(let h=0;h<t;h++){let f=(l(h+1,c)-l(h-1,c))*e,d=(l(h,c+1)-l(h,c-1))*e,m=Math.hypot(f,d,1),g=(c*t+h)*4;a.data[g]=-f/m*127.5+127.5,a.data[g+1]=d/m*127.5+127.5,a.data[g+2]=1/m*127.5+127.5,a.data[g+3]=255}return o.putImageData(a,0,0),s}function xr(i,{repeat:e=!1,srgb:t=!1}={}){let n=new kn(i);return e&&(n.wrapS=n.wrapT=Ti),t&&(n.colorSpace=Ot),n.anisotropy=8,n}function ty(i,e){let t=ln(Math.max(1,Math.round(i.width/e)),Math.max(1,Math.round(i.height/e))),n=t.getContext("2d");n.imageSmoothingQuality="high",n.drawImage(i,0,0,t.width,t.height);let r=ln(i.width,i.height),s=r.getContext("2d");return s.imageSmoothingQuality="high",s.drawImage(t,0,0,r.width,r.height),r}function Pd(){let i=ln(64,64),e=i.getContext("2d"),t=e.createImageData(64,64);for(let n=0;n<64;n++)for(let r=0;r<64;r++){let s=(.5+.5*Math.sin(n/64*Math.PI*2*8))*255,o=(n*64+r)*4;t.data[o]=t.data[o+1]=t.data[o+2]=s,t.data[o+3]=255}return e.putImageData(t,0,0),xr(ql(i,1.6),{repeat:!0})}function Id(){return xr(Xl(256,23,6,4))}function Ld(i,e){let t=String(e||"Musterfirma").replace(/\s+(GmbH|AG|KG|UG|SE|e\.K\.).*$/i,"").replace(/\s+/g," ").trim().toUpperCase()||"MUSTERFIRMA",n=300,r=220,s=20,o=42,a=40,l=1500,c=R=>`600 ${R}px "Cormorant Garamond", Georgia, serif`,h=ln(8,8).getContext("2d"),f=(R,E)=>(h.font=c(E),"letterSpacing"in h&&(h.letterSpacing="6px"),h.measureText(R).width),d=[t],m=110;if(f(t,m)>820){let R=t.split(" "),E=null;for(let x=1;x<R.length;x++){let w=[R.slice(0,x).join(" "),R.slice(x).join(" ")],L=Math.max(f(w[0],92),f(w[1],92));(!E||L<E.longer)&&(E={pair:w,longer:L})}E&&(d=E.pair,m=92);let _=Math.max(...d.map(x=>f(x,m)));_>l&&(m=Math.max(48,Math.floor(m*l/_)))}let g=Math.ceil(Math.max(...d.map(R=>f(R,m)))),M=ln(s+r+o+g+a,n),u=M.getContext("2d"),p=(n-r)/2;u.fillStyle=i,u.beginPath(),Wh(u,s,p,r,r,44),u.fill();let S=(/[\p{L}\p{N}]/u.exec(t)||["M"])[0];u.fillStyle="#ffffff",u.font='500 150px Jost, "Avenir Next", "Helvetica Neue", Arial, sans-serif',u.textAlign="center",u.textBaseline="alphabetic";let y=u.measureText(S),v=y.actualBoundingBoxAscent||105,A=y.actualBoundingBoxDescent||0;u.fillText(S,s+r/2,n/2+(v-A)/2),u.fillStyle="#1b2421",u.textAlign="left",u.textBaseline="middle",u.font=c(m),"letterSpacing"in u&&(u.letterSpacing="6px");let b=m*1.08;return d.forEach((R,E)=>{u.fillText(R,s+r+o,n/2+4+(E-(d.length-1)/2)*b)}),M}function Dd(i){let e=i.naturalWidth||i.width,t=i.naturalHeight||i.height,n=Math.min(1,1024/Math.max(e,t)),r=Math.max(8,Math.round(e*n)),s=Math.max(8,Math.round(t*n)),o=ln(r,s),a=o.getContext("2d",{willReadFrequently:!0});a.drawImage(i,0,0,r,s);let l=a.getImageData(0,0,r,s),c=l.data,h=r*s,f=0,d=0,m=0;for(let U=0;U<h;U++){if(c[U*4+3]<128){f++;continue}d++,Math.min(c[U*4],c[U*4+1],c[U*4+2])>232&&m++}let g=f>h*.02,M=d>0&&m/d>.85,u=[0,1,2].map(U=>(c[U]+c[(r-1)*4+U]+c[(h-r)*4+U]+c[(h-1)*4+U])/4),p=r,S=0,y=s,v=0;for(let U=0;U<h;U++){let q=c[U*4],W=c[U*4+1],j=c[U*4+2],z=c[U*4+3]/255,fe;if(g)fe=!M&&Math.min(q,W,j)>232?0:z;else{let Se=Math.hypot(q-u[0],W-u[1],j-u[2]);fe=Math.max(0,Math.min(1,(Se-28)/60))}let ve=Math.round(fe*255);if(c[U*4]=c[U*4+1]=c[U*4+2]=ve,c[U*4+3]=255,ve>40){let Se=U%r,Fe=(U-Se)/r;Se<p&&(p=Se),Se>S&&(S=Se),Fe<y&&(y=Fe),Fe>v&&(v=Fe)}}a.putImageData(l,0,0),(S<=p||v<=y)&&(p=0,y=0,S=r-1,v=s-1);let A=S-p+1,b=v-y+1,R=Math.max(.4,Math.min(5,A/b)),E=384,_=Math.round(E*R),x=ln(_,E),w=x.getContext("2d");w.fillStyle="#000000",w.fillRect(0,0,_,E),w.imageSmoothingQuality="high";let L=.06;w.drawImage(o,p,y,A,b,_*L,E*L,_*(1-L*2),E*(1-L*2));let F=ql(ty(x,3),5);return{mask:xr(x),normal:xr(F),aspect:R}}function Ud(i){let n=ln(1024,640),r=n.getContext("2d");r.fillStyle="#f7f0df",r.fillRect(0,0,1024,640),r.globalAlpha=.06,r.drawImage(Xl(256,91,64,2),0,0,1024,640),r.globalAlpha=1,r.strokeStyle="#b8924a",r.lineWidth=6,r.strokeRect(26,26,972,588),r.textAlign="center",r.textBaseline="alphabetic",r.fillStyle="#9a7530",r.font='500 44px Jost, "Helvetica Neue", Arial, sans-serif',"letterSpacing"in r&&(r.letterSpacing="16px"),r.fillText("F\xDCR",1024/2+8,128),"letterSpacing"in r&&(r.letterSpacing="0px");let s=String(i||"Sie").trim()||"Sie",o=g=>`italic 600 ${g}px "Cormorant Garamond", Georgia, serif`,a={width:904,top:150,bottom:588},l=s.split(" "),c=[[s]];l.length>1&&c.push([l.slice(0,-1).join(" "),l[l.length-1]]);let h=null;for(let g of c){let M=Math.floor((a.bottom-a.top)/(g.length===1?1.25:2));for(M=Math.min(M,300);M>40&&(r.font=o(M),!g.every(u=>r.measureText(u).width<=a.width));M-=4);(!h||M>h.size)&&(h={lines:g,size:M})}r.font=o(h.size),r.fillStyle="#17201c";let f=h.size*.96,d=f*h.lines.length,m=a.top+(a.bottom-a.top-d)/2+h.size*.78;return h.lines.forEach((g,M)=>r.fillText(g,1024/2,m+M*f)),xr(n,{srgb:!0})}function Nd(){let i=ln(64,64),e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,0.8)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),xr(i)}function Fd(){let i=ln(256,256),e=i.getContext("2d"),t=e.createRadialGradient(128,128,20,128,128,128);return t.addColorStop(0,"rgba(0,0,0,0.85)"),t.addColorStop(.45,"rgba(0,0,0,0.5)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,256,256),xr(i)}var mo=new D;function Pn(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;mo.copy(e),mo[n]=0,mo.normalize();let c=.5*o/(o+a),h=1-mo.angleTo(i)/l;return Math.sign(mo[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Gn=class extends Tn{constructor(e=1,t=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new D,l=new D,c=new D(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=h.length/6,g=new D,M=.5/r;for(let u=0,p=0;u<h.length;u+=3,p+=2)switch(a.fromArray(h,u),l.copy(a),l.x-=Math.sign(l.x)*M,l.y-=Math.sign(l.y)*M,l.z-=Math.sign(l.z)*M,l.normalize(),h[u+0]=c.x*Math.sign(a.x)+l.x*s,h[u+1]=c.y*Math.sign(a.y)+l.y*s,h[u+2]=c.z*Math.sign(a.z)+l.z*s,f[u+0]=l.x,f[u+1]=l.y,f[u+2]=l.z,Math.floor(u/m)){case 0:g.set(1,0,0),d[p+0]=Pn(g,l,"z","y",s,n),d[p+1]=1-Pn(g,l,"y","z",s,t);break;case 1:g.set(-1,0,0),d[p+0]=1-Pn(g,l,"z","y",s,n),d[p+1]=1-Pn(g,l,"y","z",s,t);break;case 2:g.set(0,1,0),d[p+0]=1-Pn(g,l,"x","z",s,e),d[p+1]=Pn(g,l,"z","x",s,n);break;case 3:g.set(0,-1,0),d[p+0]=1-Pn(g,l,"x","z",s,e),d[p+1]=1-Pn(g,l,"z","x",s,n);break;case 4:g.set(0,0,1),d[p+0]=1-Pn(g,l,"x","y",s,e),d[p+1]=1-Pn(g,l,"y","x",s,t);break;case 5:g.set(0,0,-1),d[p+0]=Pn(g,l,"x","y",s,e),d[p+1]=1-Pn(g,l,"y","x",s,t);break}}};var $n={width:.2,height:.115,depth:.2,wall:.005,edge:.0045,lidHeight:.042,lidOver:.006,lidOverlap:.012,band:.03,bandThick:.0012,bauble:.056},yr=$n.height,Hd=.008,Bd="#cfa650";function Yl(i,e){let t=i.index?i.toNonIndexed():i,{position:n,normal:r,uv:s}=t.attributes,o=[],a=[],l=[];for(let h=0;h<n.count;h+=3)if(![0,1,2].every(f=>r.getY(h+f)*e>.999))for(let f=0;f<3;f++)o.push(n.getX(h+f),n.getY(h+f),n.getZ(h+f)),a.push(r.getX(h+f),r.getY(h+f),r.getZ(h+f)),l.push(s.getX(h+f),s.getY(h+f));let c=new xt;return c.setAttribute("position",new et(o,3)),c.setAttribute("normal",new et(a,3)),c.setAttribute("uv",new et(l,2)),c}function Od(i,e,t,n,r){let s=new An;s.moveTo(-i/2,-e/2),s.lineTo(i/2,-e/2),s.lineTo(i/2,e/2),s.lineTo(-i/2,e/2),s.closePath();let o=new ir;o.moveTo(-t/2,-n/2),o.lineTo(-t/2,n/2),o.lineTo(t/2,n/2),o.lineTo(t/2,-n/2),o.closePath(),s.holes.push(o);let a=new Qr(s);return a.rotateX(r?-Math.PI/2:Math.PI/2),a}function kd(i,e,t){let n=new An,r=-i/2,s=-e/2;n.moveTo(r+t,s),n.lineTo(r+i-t,s),n.quadraticCurveTo(r+i,s,r+i,s+t),n.lineTo(r+i,s+e-t),n.quadraticCurveTo(r+i,s+e,r+i-t,s+e),n.lineTo(r+t,s+e),n.quadraticCurveTo(r,s+e,r,s+e-t),n.lineTo(r,s+t),n.quadraticCurveTo(r,s,r+t,s);let o=new Qr(n,8),{position:a,uv:l}=o.attributes;for(let c=0;c<a.count;c++)l.setXY(c,(a.getX(c)+i/2)/i,(a.getY(c)+e/2)/e);return o}function ny(i){let e=new Tn($n.band,$n.bandThick,i),t=e.attributes.uv;for(let n=0;n<t.count;n++)t.setY(n,t.getY(n)*(i/Hd));return e}function iy(i,e,t,n){let r=new D().crossVectors(t,n);return i.quaternion.setFromRotationMatrix(new ut().makeBasis(r,t,n)),i.position.copy(e),i}function zd(i,{segments:e,widthAt:t,across:n,swallowTail:r=0}){let s=new nr(i,!1,"catmullrom",.5),o=s.getLength(),a=[],l=[],c=[],h=3;for(let d=0;d<=e;d++){let m=d/e,g=s.getPoint(m),M=s.getTangent(m),u=n(M).normalize(),p=t(m)/2;for(let S=0;S<h;S++){let y=S/(h-1)*2-1,v=g.clone().addScaledVector(u,y*p);d===e&&r&&S!==1&&v.addScaledVector(M,r),a.push(v.x,v.y,v.z),l.push(S/(h-1),m*o/Hd)}if(d<e)for(let S=0;S<h-1;S++){let y=d*h+S;c.push(y,y+1,y+h,y+1,y+h+1,y+h)}}let f=new xt;return f.setAttribute("position",new et(a,3)),f.setAttribute("uv",new et(l,2)),f.setIndex(c),f.computeVertexNormals(),f}function ry(i){let e=new yt,t=(c,h,f)=>new D(c,h,f),n=[t(.003,.006,0),t(.022,.03,.002),t(.05,.046,.003),t(.079,.038,.002),t(.09,.018,0),t(.074,.003,-.002),t(.04,.001,-.002),t(.003,.004,0)],r=zd(n,{segments:64,widthAt:c=>$n.band*(.42+.62*Math.sin(Math.PI*c)**.5),across:()=>new D(0,0,1)}),s=[[.1,.62,1],[Math.PI-.1,-.62,1],[-.98,.2,.76],[Math.PI+.98,-.2,.76],[.95,.9,.7],[Math.PI-.95,-.9,.7]];for(let[c,h,f]of s){let d=new Je(r,i);d.rotation.set(h,c,0,"YXZ"),d.scale.setScalar(f),e.add(d)}let o=[t(.002,.006,.004),t(.024,.0042,.03),t(.047,.0058,.062),t(.063,.0036,.093),t(.071,-.004,.112),t(.074,-.024,.1185)],a=zd(o,{segments:36,widthAt:c=>$n.band*(.5+.42*Math.min(1,c*3)),across:c=>new D().crossVectors(c,new D(0,1,0)),swallowTail:.012});for(let c of[1,-1]){let h=new Je(a,i);h.scale.x=c,e.add(h)}let l=new Je(new ft(.0125,24,16),i);return l.scale.set(1.25,.9,1.5),l.position.y=.009,e.add(l),e}function Gd(i){let{width:e,height:t,depth:n,wall:r,edge:s,lidHeight:o,lidOver:a,lidOverlap:l,band:c,bandThick:h}=$n,f=new yt,d=[],m=Pd(),g={paper:new ui({roughness:.64,metalness:0,sheen:.15,sheenRoughness:.5}),ribbon:new ui({color:Bd,metalness:1,roughness:.34,side:kt,normalMap:m,normalScale:new me(.1,.1),alphaMap:Id(),alphaTest:0}),lining:new at({color:"#ecd9a8",roughness:.75,side:Ft,emissive:"#ffb752",emissiveIntensity:0}),lidLining:new at({color:"#ecd9a8",roughness:.75,side:Ft,emissive:"#ffb752",emissiveIntensity:0}),gold:new at({color:Bd,metalness:1,roughness:.24}),tag:new at({roughness:.8}),tagEdge:new at({color:"#c9a55e",metalness:.3,roughness:.45}),bauble:new ui({metalness:.92,roughness:.1,clearcoat:.7,clearcoatRoughness:.05}),foil:new at({color:"#f6dc98",metalness:1,roughness:.26,emissive:"#c99a36",emissiveIntensity:.62,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,normalScale:new me(.7,.7)})},M=(G,ne,P,ce=!0)=>{let ae=new Je(ne,P);return ae.castShadow=ce,ae.receiveShadow=!0,G.add(ae),ce&&d.push(ae),ae},u=Yl(new Gn(e,t,n,5,s),1);u.translate(0,t/2,0),M(f,u,g.paper);let p=Yl(new Tn(e-r*2,t-r,n-r*2),1);p.translate(0,r+(t-r)/2,0),M(f,p,g.lining,!1);let S=Od(e-s*2,n-s*2,e-r*2,n-r*2,!0);S.translate(0,t,0),M(f,S,g.paper,!1);let y=e+a*2,v=n+a*2,A=new yt;A.position.set(0,t-l,-v/2),f.add(A);let b=Yl(new Gn(y,o,v,5,s),-1);b.translate(0,o/2,v/2),M(A,b,g.paper);let R=Yl(new Tn(y-r*2,o-r,v-r*2),-1);R.translate(0,(o-r)/2,v/2),M(A,R,g.lidLining,!1);let E=Od(y-s*2,v-s*2,y-r*2,v-r*2,!1);E.translate(0,0,v/2),M(A,E,g.paper,!1);let _=[],x=(G,ne,P,ce,ae)=>{let te=iy(M(G,ny(ne),g.ribbon),P,ce,ae);return _.push(te),te},w=new D(1,0,0),L=new D(0,1,0),F=new D(0,0,1),U=t-l,q=h/2;x(f,U,new D(0,U/2,n/2+q),F,L),x(f,U,new D(0,U/2,-n/2-q),F.clone().negate(),L),x(f,U,new D(e/2+q,U/2,0),w,L),x(f,U,new D(-e/2-q,U/2,0),w.clone().negate(),L);let W=v/2;x(A,o,new D(0,o/2,v+q),F,L),x(A,o,new D(0,o/2,-q),F.clone().negate(),L),x(A,o,new D(y/2+q,o/2,W),w,L),x(A,o,new D(-y/2-q,o/2,W),w.clone().negate(),L),x(A,v+h*2,new D(0,o+q,W),L,F),x(A,y+h*2,new D(0,o+q+3e-4,W),L,w);let j=ry(g.ribbon);j.position.set(0,o+h,W),j.traverse(G=>{G.isMesh&&(G.castShadow=!0,d.push(G),_.push(G))}),A.add(j);let z=new yt,fe={width:.144,height:.09};z.position.set(0,U*.49,n/2+h+.0018),z.rotation.z=-.035,f.add(z);let ve=M(z,kd(fe.width+.004,fe.height+.004,.0066),g.tagEdge,!1);ve.position.z=-5e-4,M(z,kd(fe.width,fe.height,.005),g.tag,!1),M(z,new jt(.0034,.001,8,24),g.gold,!1).position.set(0,fe.height/2-.0088,6e-4);let Fe=new nr([new D(0,fe.height/2-.0088,8e-4),new D(.003,fe.height/2+.004,.0016),new D(.0045,U-z.position.y-.001,6e-4)]);M(z,new Ys(Fe,16,5e-4,6),g.gold,!1);let Le=new yt;Le.visible=!1,f.add(Le);let ee=$n.bauble;M(Le,new ft(ee,72,48),g.bauble);let B=M(Le,new Pt(.0118,.0136,.015,32),g.gold);B.position.y=ee+.0052;let H=M(Le,new jt(.0078,.0013,10,32),g.gold);H.position.y=ee+.019;let N=null,Y=new js("#ffcf85",0,1.1,2);Y.position.set(0,t*.55,0),f.add(Y);function Z(G){let ne=new Ue(G);g.paper.color.copy(ne),g.paper.sheenColor=ne.clone().lerp(new Ue("#ffffff"),.22),g.bauble.color.copy(ne)}function re(G){let ne=Dd(G);for(let le of["alphaMap","normalMap"])g.foil[le]&&g.foil[le].dispose();g.foil.alphaMap=ne.mask,g.foil.normalMap=ne.normal,g.foil.needsUpdate=!0;let ce=ne.aspect>=1.25?Math.min(.92,.3*ne.aspect+.25):.5,ae=Math.max(.14,Math.min(.62,ce/ne.aspect));N&&(Le.remove(N),N.geometry.dispose());let te=new ft(ee*1.004,64,32,Math.PI/2-ce,ce*2,Math.PI/2-ae,ae*2);N=new Je(te,g.foil),Le.add(N)}function ye(G){g.tag.map&&g.tag.map.dispose(),g.tag.map=Ud(G),g.tag.needsUpdate=!0}return Z(i.colour),{group:f,lid:A,bow:j,tag:z,bauble:Le,glow:Y,materials:g,ribbonParts:_,shadowCasters:d,setColour:Z,setLogo:re,setRecipient:ye}}var Xh=26,qh={blending:ka,blendEquation:Bn,blendSrc:es,blendDst:es,blendEquationAlpha:Bn,blendSrcAlpha:za,blendDstAlpha:es},Vd=60,Zl=["#ffd08a","#ffbe5c","#ffdca6","#ffab3d","#ffc978"];function sy(i){let e=new Jr;e.background=new Ue("#1c170e");let t=new D(0,.2,0),n=(l,c,h,f,d,m,g)=>{let M=new Xt({color:new Ue(h).multiplyScalar(f),side:kt}),u=new Je(new Qt(l,c),M);u.position.set(d,m,g),u.lookAt(t),e.add(u)};n(4.2,2.4,"#fff1dc",3.4,0,4.4,1.4),n(1.5,3.4,"#ffd9a0",4.2,-4.2,1.7,1.6),n(1.1,3.2,"#cfe0ff",2.4,4.4,1.9,-.6),n(3.6,1.6,"#ffe7c2",2.6,.6,1,4.8),n(5,3,"#ffd9a0",.9,0,-1.6,3.2);let r=hs(11),s=new ft(1,10,8);for(let l=0;l<54;l++){let c=new Ue(Zl[l%Zl.length]).multiplyScalar(28+r()*46),h=new Je(s,new Xt({color:c})),f=r()*Math.PI*2,d=4+r()*2;h.position.set(Math.cos(f)*d,.15+r()*3.2,Math.sin(f)*d),h.scale.setScalar(.03+r()*.045),e.add(h)}let o=new os(i),a=o.fromScene(e,.03).texture;return o.dispose(),a}function oy(){let i=new mt({side:Ft,depthWrite:!1,uniforms:{uWarm:{value:0}},vertexShader:"varying vec3 vDirection; void main() { vDirection = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      uniform float uWarm;
      varying vec3 vDirection;
      void main() {
        float height = normalize(vDirection).y;
        vec3 top = vec3(0.004, 0.007, 0.006);
        vec3 horizon = mix(vec3(0.014, 0.012, 0.009), vec3(0.04, 0.028, 0.014), uWarm);
        gl_FragColor = vec4(mix(horizon, top, smoothstep(-0.04, 0.5, height)), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),e=new Je(new ft(30,32,16),i);return e.frustumCulled=!1,e}function ay(i){let t=hs(5),n=new Float32Array(78*3),r=new Float32Array(78*3),s=new Float32Array(78),o=new Float32Array(78),a=[];for(let d=0;d<78;d++)n.set([(t()*2-1)*3.4,.12+t()**1.3*2.7,-1.9-t()*2.9],d*3),s[d]=.05+t()**2*.2,o[d]=t(),t()<.14&&a.push(d),new Ue(Zl[d%Zl.length]).toArray(r,d*3);let l=new xt;l.setAttribute("position",new _t(n,3)),l.setAttribute("aColour",new _t(r,3)),l.setAttribute("aSize",new _t(s,1)),l.setAttribute("aSeed",new _t(o,1));let c=new mt({transparent:!0,depthWrite:!1,blending:fi,uniforms:{uTime:{value:0},uScale:{value:1},uStrength:{value:.26}},vertexShader:`
      attribute vec3 aColour;
      attribute float aSize;
      attribute float aSeed;
      uniform float uTime;
      uniform float uScale;
      varying vec3 vColour;
      varying float vAlpha;
      void main() {
        vec3 p = position;
        p.x += sin(uTime * 0.11 + aSeed * 6.283) * 0.07;
        p.y += cos(uTime * 0.08 + aSeed * 4.1) * 0.035;
        vec4 view = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * view;
        gl_PointSize = min(300.0, aSize * uScale / -view.z);
        vAlpha = 0.6 + 0.4 * sin(uTime * (0.5 + aSeed) + aSeed * 40.0);
        vColour = aColour;
      }`,fragmentShader:`
      uniform float uStrength;
      varying vec3 vColour;
      varying float vAlpha;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        float disc = smoothstep(1.0, 0.9, d);
        float edge = smoothstep(0.7, 0.96, d) * 0.14;
        gl_FragColor = vec4(vColour * (0.6 + edge) * uStrength * vAlpha * disc, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),h=new hi(l,c);h.frustumCulled=!1;let f=d=>{let m=new Ue(d).lerp(new Ue("#ffffff"),.25);for(let g of a)m.toArray(r,g*3);l.attributes.aColour.needsUpdate=!0};return f(i),{points:h,material:c,setBrand:f}}function ly(i){let t=hs(3),n=new Float32Array(240*3),r=new Float32Array(240*2);for(let l=0;l<240;l++)n.set([(t()*2-1)*1.7,t()*2.1,-2.2+t()*3.2],l*3),r.set([t(),t()],l*2);let s=new xt;s.setAttribute("position",new _t(n,3)),s.setAttribute("aSeed",new _t(r,2));let o=new mt({transparent:!0,depthWrite:!1,...qh,uniforms:{uTime:{value:0},uScale:{value:1},uSprite:{value:i}},vertexShader:`
      attribute vec2 aSeed;
      uniform float uTime;
      uniform float uScale;
      varying float vAlpha;
      void main() {
        vec3 p = position;
        p.y = mod(p.y - uTime * (0.045 + aSeed.x * 0.07), 2.1);
        p.x += sin(uTime * 0.5 + aSeed.y * 30.0) * 0.03;
        vec4 view = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * view;
        // Flakes away from the gift are out of focus: larger and fainter.
        float blur = 1.0 + abs(p.z) * 0.9;
        gl_PointSize = min(48.0, (0.005 + aSeed.y * 0.005) * blur * uScale / -view.z);
        vAlpha = (0.42 / (blur * blur)) * smoothstep(0.0, 0.25, p.y) * smoothstep(2.1, 1.7, p.y);
      }`,fragmentShader:`
      uniform sampler2D uSprite;
      varying float vAlpha;
      void main() {
        gl_FragColor = vec4(vec3(0.9, 0.95, 1.0) * texture2D(uSprite, gl_PointCoord).a * vAlpha, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),a=new hi(s,o);return a.frustumCulled=!1,{points:a,material:o}}function cy(i){let n=hs(17),r=new Float32Array(620*3),s=new Float32Array(620*3),o=new Float32Array(620*4),a=$n.width/2;for(let f=0;f<620;f++){if(o.set([n(),n(),n(),f<260?0:1],f*4),f>=260)continue;let d=n()<.45,m=(n()*2-1)*a,g=n()<.5,M=d?(n()*2-1)*.08:g?(n()*2-1)*.015:m,u=d?(n()*2-1)*.02:g?m:(n()*2-1)*.015;r.set([M,yr+.032+(d?n()*.04:0),u],f*3),s.set([(n()*2-1)*.16,.08+n()*.3,(n()*2-1)*.16],f*3)}let l=new xt;l.setAttribute("position",new _t(r,3)),l.setAttribute("aVelocity",new _t(s,3)),l.setAttribute("aSeed",new _t(o,4));let c=new mt({transparent:!0,depthWrite:!1,...qh,uniforms:{uTime:{value:0},uReveal:{value:-1},uGlow:{value:0},uScale:{value:1},uSprite:{value:i},uBoxTop:{value:yr}},vertexShader:`
      attribute vec3 aVelocity;
      attribute vec4 aSeed;
      uniform float uTime;
      uniform float uReveal;
      uniform float uGlow;
      uniform float uScale;
      uniform float uBoxTop;
      varying float vAlpha;
      void main() {
        vec3 p;
        float alpha;
        float twinkle = 0.55 + 0.45 * sin(uTime * (7.0 + aSeed.y * 9.0) + aSeed.x * 60.0);
        if (aSeed.w < 0.5) {
          float age = uReveal - aSeed.x * 0.75;
          p = position + aVelocity * age + vec3(0.0, 0.06 * age * age, 0.0);
          p.x += sin(age * 4.0 + aSeed.z * 20.0) * 0.012;
          alpha = step(0.0, age) * smoothstep(1.9, 0.2, age);
        } else {
          float life = fract(uTime * (0.09 + 0.1 * aSeed.y) + aSeed.x);
          float spread = (0.012 + 0.07 * aSeed.z) * (1.0 + life * 1.5);
          float angle = aSeed.x * 6.283 + life * (1.2 + aSeed.y * 2.4) + uTime * 0.18;
          p = vec3(cos(angle) * spread, uBoxTop - 0.07 + life * 0.66, sin(angle) * spread);
          alpha = sin(3.14159 * life) * uGlow;
        }
        vec4 view = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * view;
        gl_PointSize = min(28.0, (0.003 + aSeed.y * 0.0052) * uScale / -view.z);
        vAlpha = alpha * twinkle;
      }`,fragmentShader:`
      uniform sampler2D uSprite;
      varying float vAlpha;
      void main() {
        gl_FragColor = vec4(vec3(1.0, 0.72, 0.3) * 1.25 * texture2D(uSprite, gl_PointCoord).a * vAlpha, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),h=new hi(l,c);return h.frustumCulled=!1,{points:h,material:c}}function hy(){let e=new Pt(.16,$n.width/2-.014,.5,48,1,!0);e.translate(0,yr-.004+.5/2,0);let t=new mt({transparent:!0,depthWrite:!1,side:kt,...qh,uniforms:{uGlow:{value:0},uColour:{value:new Ue("#ffc978")}},vertexShader:`
      varying vec3 vNormalView;
      varying vec3 vToCamera;
      varying float vHeight;
      void main() {
        vec4 view = modelViewMatrix * vec4(position, 1.0);
        vNormalView = normalMatrix * normal;
        vToCamera = -view.xyz;
        vHeight = uv.y;
        gl_Position = projectionMatrix * view;
      }`,fragmentShader:`
      uniform float uGlow;
      uniform vec3 uColour;
      varying vec3 vNormalView;
      varying vec3 vToCamera;
      varying float vHeight;
      void main() {
        float facing = min(abs(dot(normalize(vNormalView), normalize(vToCamera))), 1.0);
        // On pixels that the upper rim only touches, the height comes out a hair above one. pow() of a negative
        // base is not a number on real graphics hardware, and the glow smears one such pixel into a black block.
        float fade = clamp(1.0 - vHeight, 0.0, 1.0);
        float strength = pow(facing, 2.4) * pow(fade, 1.7) * uGlow;
        gl_FragColor = vec4(uColour * strength, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),n=new Je(e,t);return n.renderOrder=3,{mesh:n,material:t}}function uy(){let i={uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uStrength:{value:.42},uFloor:{value:new Ue("#050807")}},vertexShader:`
      uniform mat4 textureMatrix;
      varying vec4 vUv;
      varying vec3 vWorld;
      void main() {
        vUv = textureMatrix * vec4(position, 1.0);
        vWorld = (modelMatrix * vec4(position, 1.0)).xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      uniform sampler2D tDiffuse;
      uniform float uStrength;
      uniform vec3 uFloor;
      varying vec4 vUv;
      varying vec3 vWorld;
      void main() {
        vec2 uv = vUv.xy / vUv.w;
        float distance = length(vWorld.xz);
        // Two fixed rings of samples: the mirror image stays smooth, without speckle.
        float spread = 0.006 + distance * 0.014;
        vec3 mirrored = min(texture2D(tDiffuse, uv).rgb, vec3(1.6)) * 2.0;
        for (int i = 0; i < 8; i++) {
          float angle = float(i) * 0.7853982;
          vec2 direction = vec2(cos(angle), sin(angle)) * spread;
          mirrored += min(texture2D(tDiffuse, uv + direction * 0.5).rgb, vec3(1.6)) * 1.5;
          mirrored += min(texture2D(tDiffuse, uv + direction).rgb, vec3(1.6));
        }
        mirrored /= 22.0;
        float near = smoothstep(1.7, 0.08, distance);
        float edge = smoothstep(3.4, 1.0, distance);
        gl_FragColor = vec4(uFloor + mirrored * uStrength * near, edge);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`},e=new po(new Qt(9,9),{textureWidth:320,textureHeight:320,clipBias:.001,multisample:0,shader:i});return e.rotation.x=-Math.PI/2,e.material.transparent=!0,e.renderOrder=-2,e}var fy=256,dy=4096,py=`
  uniform sampler2D tDiffuse;
  uniform float luminosityThreshold;
  uniform float smoothWidth;
  varying vec2 vUv;
  void main() {
    vec3 colour = texture2D(tDiffuse, vUv).rgb;
    // Looked at as bit patterns too: drivers that calculate "fast" may answer comparisons with such values wrongly.
    bvec3 endless = equal(floatBitsToUint(colour) & uvec3(0x7f800000u), uvec3(0x7f800000u));
    bool trusted = all(greaterThanEqual(colour, vec3(0.0))) && all(lessThanEqual(colour, vec3(${dy.toFixed(1)})));
    colour = !any(endless) && trusted ? min(colour, vec3(${fy.toFixed(1)})) : vec3(0.0);
    float brightness = dot(colour, vec3(0.2126, 0.7152, 0.0722));
    gl_FragColor = vec4(colour * smoothstep(luminosityThreshold, luminosityThreshold + smoothWidth, brightness), 1.0);
  }`,my={uniforms:{tDiffuse:{value:null},uTime:{value:0},uVignette:{value:.55}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uVignette;
    varying vec2 vUv;
    float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main() {
      vec4 colour = texture2D(tDiffuse, vUv);
      float centre = smoothstep(0.95, 0.25, length((vUv - 0.5) * vec2(1.0, 1.12)));
      colour.rgb *= mix(1.0 - uVignette, 1.0, centre);
      colour.rgb += (hash(vUv * vec2(1543.0, 977.0) + fract(uTime) * 91.0) - 0.5) * 0.02;
      gl_FragColor = colour;
    }`};function Wd(i,{brand:e,pixelRatioCap:t=2,samples:n=4}){let r=new Ol({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"});if(!r.getContext().getExtension("EXT_color_buffer_float"))throw new Error("no float render targets");r.toneMapping=ts,r.toneMappingExposure=1.05,r.shadowMap.enabled=!0,r.shadowMap.type=Oa;let s=new Jr,o=new Ue("#040706");s.background=o,s.environment=sy(r),s.environmentIntensity=.78;let a=new Ut(Xh,1,.05,80),l=new Qs("#fff0dc",15,7,.4,.95,2);l.position.set(-.85,1.75,1.25),l.target.position.set(0,.08,0),l.castShadow=!0,l.shadow.mapSize.set(2048,2048),l.shadow.radius=7,l.shadow.bias=-2e-4,l.shadow.normalBias=.015,l.shadow.camera.near=.5,l.shadow.camera.far=5;let c=new eo("#d6e2ff",.4);c.position.set(1.4,1,-1.7),s.add(l,l.target,c);let h=Nd(),f=oy(),d=ay(e),m=ly(h),g=cy(h),M=hy(),u=uy(),p=document.createElement("canvas");p.width=p.height=128;let S=p.getContext("2d"),y=S.createRadialGradient(64,64,8,64,64,64);y.addColorStop(0,"rgba(8, 11, 10, 1)"),y.addColorStop(.55,"rgba(6, 9, 8, 1)"),y.addColorStop(1,"rgba(5, 8, 7, 0)"),S.fillStyle=y,S.fillRect(0,0,128,128);let v=new kn(p);v.colorSpace=Ot;let A=new Je(new Qt(9,9),new Xt({map:v,transparent:!0,depthWrite:!1}));A.rotation.x=-Math.PI/2,A.renderOrder=-2,A.visible=!1;let b=u.onBeforeRender;u.onBeforeRender=()=>{},u.updateMatrixWorld(!0);function R(){u.visible&&(m.points.visible=g.points.visible=!1,b.call(u,r,s,a),m.points.visible=g.points.visible=!0,r.setRenderTarget(null))}let E=new Je(new Qt(9,9),new Xt({colorWrite:!1}));E.rotation.x=-Math.PI/2,E.renderOrder=-3,E.visible=!1,s.add(E);let _=new Je(new Qt(3,3),new Zs({opacity:.38}));_.rotation.x=-Math.PI/2,_.position.y=4e-4,_.receiveShadow=!0;let x=new Je(new Qt(.56,.56),new Xt({map:Fd(),transparent:!0,depthWrite:!1,opacity:.9}));x.rotation.x=-Math.PI/2,x.position.y=7e-4;let w=new Je(new Qt(1.5,1.5),new Xt({map:h,color:"#3b2a0e",transparent:!0,depthWrite:!1,blending:fi}));w.rotation.x=-Math.PI/2,w.position.y=.001;let L=new Je(new Qt(3.2,2.2),new Xt({map:h,color:"#2c1d09",transparent:!0,depthWrite:!1,blending:fi}));L.position.set(0,1.1,-1.1),s.add(f,L,d.points,u,A,_,x,w,m.points,M.mesh,g.points);let F=new Nt(4,4,{type:en,samples:n}),U=new Gl(r,F);U.addPass(new Vl(s,a));let q=new cs(new me(256,256),.4,.6,.96);q.materialHighPassFilter.fragmentShader=py,U.addPass(q),U.addPass(new Wl);let W=new ls(my);U.addPass(W);let j={width:1,height:1,ratio:1},z=2,fe=!1;function ve(Le,ee){j.width=Math.max(1,Le),j.height=Math.max(1,ee),j.ratio=Math.min(window.devicePixelRatio||1,[1.25,1.5,t][z]),r.setPixelRatio(j.ratio),r.setSize(j.width,j.height,!1),U.setPixelRatio(j.ratio),U.setSize(j.width,j.height),a.aspect=j.width/j.height,a.updateProjectionMatrix();let B=j.height*j.ratio/(2*Math.tan(Rt.degToRad(a.fov/2)));for(let H of[d,m,g,...Fe.scaled])H.material.uniforms.uScale.value=B}function Se(Le,ee,B){d.material.uniforms.uTime.value=Le,m.material.uniforms.uTime.value=Le,g.material.uniforms.uTime.value=Le,g.material.uniforms.uReveal.value=ee,g.material.uniforms.uGlow.value=B,M.material.uniforms.uGlow.value=B*(.055+.008*Math.sin(Le*1.7)),f.material.uniforms.uWarm.value=B,w.material.color.set("#3b2a0e").multiplyScalar(.5+B*1.1),L.material.color.set("#2c1d09").multiplyScalar(.55+B*.9),W.uniforms.uTime.value=Le}let Fe={renderer:r,scene:s,camera:a,size:j,bokeh:d,sprite:h,resize:ve,update:Se,scaled:[],fieldOfView:Xh,cameraView:Vd,render(){if(fe||z===0){r.render(s,a);return}R(),U.render()},setThroughCamera(Le){fe=Le,s.background=Le?null:o;for(let ee of[f,L,d.points,w])ee.visible=!Le;E.visible=Le,u.visible=!Le&&z>0,A.visible=!Le&&z===0,a.fov=Le?Vd:Xh,ve(j.width,j.height)},quality:()=>z,setQuality(Le){z=Math.max(0,Math.min(2,Le)),u.visible=!fe&&z>0,A.visible=!fe&&z===0;let ee=z===2?320:224;u.getRenderTarget().setSize(ee,ee),ve(j.width,j.height)}};return Fe}var gy={C:0,D:2,E:4,F:5,G:7,A:9,B:11};function Mt(i){let[,e,t,n]=/^([A-G])(#?)(\d)$/.exec(i);return 440*Math.pow(2,(gy[e]+(t?1:0)+(Number(n)-4)*12-9)/12)}var vy={C:{bass:"C3",notes:["E4","G4","C5"]},F:{bass:"F3",notes:["F4","A4","C5"]},G:{bass:"G3",notes:["D4","G4","B4"]},D:{bass:"D3",notes:["D4","F#4","A4"]}},_y=[["C",[["E5",1],["E5",1],["E5",2]]],["C",[["E5",1],["E5",1],["E5",2]]],["C",[["E5",1],["G5",1],["C5",1.5],["D5",.5]]],["C",[["E5",4]]],["F",[["F5",1],["F5",1],["F5",1.5],["F5",.5]]],["C",[["F5",1],["E5",1],["E5",1],["E5",.5],["E5",.5]]],["D",[["E5",1],["D5",1],["D5",1],["E5",1]]],["G",[["D5",2],["G5",2]]],["C",[["E5",1],["E5",1],["E5",2]]],["C",[["E5",1],["E5",1],["E5",2]]],["C",[["E5",1],["G5",1],["C5",1.5],["D5",.5]]],["C",[["E5",4]]],["F",[["F5",1],["F5",1],["F5",1.5],["F5",.5]]],["C",[["F5",1],["E5",1],["E5",1],["E5",.5],["E5",.5]]],["G",[["G5",1],["G5",1],["F5",1],["D5",1]]],["C",[["C5",3]]],["C",[["G4",1],["E5",1],["D5",1],["C5",1]]],["C",[["G4",3],["G4",.5],["G4",.5]]],["C",[["G4",1],["E5",1],["D5",1],["C5",1]]],["F",[["A4",4]]],["F",[["A4",1],["F5",1],["E5",1],["D5",1]]],["G",[["B4",4]]],["G",[["G5",1],["G5",1],["F5",1],["D5",1]]],["C",[["E5",4]]],["C",[["G4",1],["E5",1],["D5",1],["C5",1]]],["C",[["G4",4]]],["C",[["G4",1],["E5",1],["D5",1],["C5",1]]],["F",[["A4",3],["A4",1]]],["F",[["A4",1],["F5",1],["E5",1],["D5",1]]],["C",[["G5",1],["G5",1],["G5",1],["G5",1]]],["G",[["A5",1],["G5",1],["F5",1],["D5",1]]],["C",[["C5",2],["G5",2]]]],xy=[["C",[["G4",1.5],["A4",.5],["G4",1]]],["C",[["E4",3]]],["C",[["G4",1.5],["A4",.5],["G4",1]]],["C",[["E4",3]]],["G",[["D5",2],["D5",1]]],["G",[["B4",3]]],["C",[["C5",2],["C5",1]]],["C",[["G4",3]]],["F",[["A4",2],["A4",1]]],["F",[["C5",1.5],["B4",.5],["A4",1]]],["C",[["G4",1.5],["A4",.5],["G4",1]]],["C",[["E4",3]]],["F",[["A4",2],["A4",1]]],["F",[["C5",1.5],["B4",.5],["A4",1]]],["C",[["G4",1.5],["A4",.5],["G4",1]]],["C",[["E4",3]]],["G",[["D5",2],["D5",1]]],["G",[["F5",1.5],["D5",.5],["B4",1]]],["C",[["C5",3]]],["C",[["E5",3]]],["C",[["C5",1],["G4",1],["E4",1]]],["G",[["G4",1.5],["F4",.5],["D4",1]]],["C",[["C4",3]]],["C",[]]];function Xd(){let i=null,e=null,t=null,n=null,r=null;function s(){if(i)return!0;let u=window.AudioContext||window.webkitAudioContext;if(!u)return!1;i=new u;let p=i.createDynamicsCompressor();p.threshold.value=-10,p.ratio.value=6,p.connect(i.destination),e=i.createGain(),e.gain.value=.9,e.connect(p),t=i.createGain(),t.gain.value=0,t.connect(p);let S=i.createDelay(1);S.delayTime.value=.24;let y=i.createGain();y.gain.value=.22;let v=i.createBiquadFilter();v.type="lowpass",v.frequency.value=3e3,e.connect(S),S.connect(v),v.connect(y),y.connect(S),v.connect(p),n=i.createBuffer(1,i.sampleRate,i.sampleRate);let A=n.getChannelData(0);for(let b=0;b<A.length;b++)A[b]=Math.random()*2-1;return!0}function o(u,p,S,y,{type:v="sine",to:A=p,out:b=e,wobble:R=0}={}){let E=i.createOscillator(),_=i.createGain();if(E.type=v,E.frequency.setValueAtTime(p,u),A!==p&&E.frequency.exponentialRampToValueAtTime(A,u+y),R){let x=i.createOscillator(),w=i.createGain();x.frequency.value=17,w.gain.setValueAtTime(R,u),w.gain.exponentialRampToValueAtTime(1,u+y),x.connect(w),w.connect(E.frequency),x.start(u),x.stop(u+y+.05)}_.gain.setValueAtTime(1e-4,u),_.gain.exponentialRampToValueAtTime(S,u+.006),_.gain.exponentialRampToValueAtTime(1e-4,u+y),E.connect(_),_.connect(b),E.start(u),E.stop(u+y+.05)}function a(u,p,S,{kind:y="bandpass",from:v=2e3,to:A=v,sharp:b=1,out:R=e}={}){let E=i.createBufferSource();E.buffer=n;let _=i.createBiquadFilter();_.type=y,_.Q.value=b,_.frequency.setValueAtTime(v,u),A!==v&&_.frequency.exponentialRampToValueAtTime(A,u+p);let x=i.createGain();x.gain.setValueAtTime(S,u),x.gain.exponentialRampToValueAtTime(1e-4,u+p),E.connect(_),_.connect(x),x.connect(R),E.start(u,Math.random()*.8,p+.02)}function l(u,p,S,y,v=e){o(u,p,S,y,{out:v}),o(u,p*2,S*.3,y*.55,{out:v}),o(u,p*4.2,S*.11,y*.22,{out:v})}function c(u,p,{lively:S}){let y=[],v=b=>y[Math.round(b*2)]=y[Math.round(b*2)]||[];u.forEach(([b,R],E)=>{let _=E*p,x=vy[b],w=_;for(let[L,F]of R){let U=Mt(L);v(w).push((q,W)=>l(q,U,S?.2:.16,Math.max(.35,F*W*(S?1.1:1.6)),t)),w+=F}if(S){for(let[L,F]of[[0,x.bass],[2,x.notes[1].replace(/\d/,"3")]]){let U=Mt(F);v(_+L).push(q=>o(q,U,.2,.3,{type:"triangle",out:t}))}for(let L of[1,3])v(_+L).push(F=>{for(let U of x.notes)o(F,Mt(U),.045,.17,{type:"triangle",out:t})});for(let L=0;L<p*2;L++)v(_+L/2).push(F=>a(F,.05,L%2?.035:.07,{from:7600,sharp:3.5,out:t}))}else[x.bass,x.notes[0],x.notes[1]].forEach((L,F)=>{let U=Mt(L);v(_+F).push((q,W)=>o(q,U,.07,W*2.4,{out:t}))})});let A=u.length*p*2;for(let b=0;b<A;b++)y[b]=y[b]||[];return y}let h={fight:{steps:c(_y,4,{lively:!0}),beatsPerMinute:176,loop:!0,level:.34},calm:{steps:c(xy,3,{lively:!1}),beatsPerMinute:80,loop:!1,level:.5}};function f(){if(r)for(r.time<i.currentTime&&(r.time=i.currentTime+.05);r&&r.time<i.currentTime+.3;){let u=60/(r.song.beatsPerMinute*r.tempo);for(let p of r.song.steps[r.step])p(r.time,u);r.time+=u/2,r.step++,r.step>=r.song.steps.length&&(r.song.loop?r.step=0:(clearInterval(r.timer),r=null))}}function d(){r&&(clearInterval(r.timer),r=null,t.gain.cancelScheduledValues(i.currentTime),t.gain.setTargetAtTime(0,i.currentTime,.12))}function m(u){if(!s())return;d();let p=h[u],S=i.currentTime+.5;t.gain.cancelScheduledValues(i.currentTime),t.gain.setValueAtTime(0,S-.05),t.gain.linearRampToValueAtTime(p.level,S),r={song:p,step:0,time:S,tempo:1,timer:setInterval(f,60)},f()}function g(u){s()&&(i.state==="suspended"&&i.resume(),u(i.currentTime+.01))}let M=["C6","D6","E6","G6","A6","C7","D7","E7"].map(Mt);return{unlock(){g(()=>{})},music(u){u?m(u):i&&d()},hurry(u){r&&(r.tempo=u?1.13:1)},knock(){g(u=>{o(u,520,.22,.07,{type:"triangle",to:300}),a(u,.03,.12,{from:1800})})},giggle(){g(u=>{[760,920,760,980,1100].forEach((p,S)=>o(u+S*.08,p,.075,.07,{type:"triangle",to:p*.86}))})},bang(){g(u=>{a(u,.12,.4,{kind:"highpass",from:1500}),o(u,620,.3,.16,{to:170}),["C6","E6","G6","C7"].forEach((p,S)=>l(u+.06+S*.055,Mt(p),.09,.5))})},caught(){g(u=>{a(u,.2,.3,{from:1300,to:420,sharp:.9}),o(u+.02,420,.16,.16,{type:"triangle",to:260,wobble:30}),o(u+.3,233,.11,.24,{type:"sawtooth",to:220}),o(u+.58,196,.11,.42,{type:"sawtooth",to:165})})},pop(){g(u=>{o(u,300,.16,.1,{type:"triangle",to:860}),l(u+.07,Mt("G6"),.04,.25)})},swoosh(){g(u=>o(u,620,.06,.13,{to:1500}))},hit(u,p){g(S=>{if(o(S,250,.2,.34,{to:330,wobble:70}),o(S+.03,1500,.07,.08,{type:"triangle",to:2300}),a(S,.07,.12,{kind:"highpass",from:3e3}),l(S+.05,M[Math.min(M.length-1,Math.max(0,u-1))],.13,.5),p==="chef")for(let y of[311,370])o(S+.12,y,.07,.2,{type:"square"});p==="rund"&&(o(S+.02,640,.13,.5,{type:"triangle"}),o(S+.02,987,.07,.38),o(S+.02,1510,.04,.22)),p==="lang"&&o(S+.1,1900,.06,.14,{type:"triangle",to:2900,wobble:40})})},heat(u){g(p=>{o(p,300+u*90,.09,.28,{type:"sawtooth",to:900+u*420}),["C6","E6","G6"].slice(0,u).forEach((S,y)=>l(p+.2+y*.05,Mt(S)*(u===3?2:1),.09,.6))})},rush(){g(u=>{for(let p of[0,.16])l(u+p,Mt("A6"),.12,.35),o(u+p,Mt("A5"),.07,.18,{type:"square"})})},nose(u){g(p=>o(p+.06,380+u*140,.08,.2,{to:700+u*260}))},longNose(){g(u=>{o(u+.05,500,.1,.3,{to:2200,wobble:25});for(let[p,S]of[[.34,"G5"],[.46,"C6"]])o(u+p,Mt(S),.09,.2,{type:"square"})})},cocky(){g(u=>{[["G5",0],["E5",.13],["A5",.26],["G5",.39],["E5",.52]].forEach(([p,S])=>o(u+S,Mt(p),.06,.12,{type:"triangle"}))})},toy(){g(u=>{o(u,380,.18,.12,{to:900}),["E6","G6","B6","E7"].forEach((p,S)=>l(u+.08+S*.06,Mt(p),.07,.4))})},land(){g(u=>{a(u,.08,.1,{kind:"highpass",from:2400}),l(u+.02,Mt("E7"),.06,.5)})},shovel(){g(u=>{a(u,.7,.45,{from:500,to:3200,sharp:.7}),o(u,180,.2,.55,{type:"triangle",to:420}),o(u+.32,150,.3,.35,{to:60}),a(u+.32,.5,.3,{kind:"lowpass",from:900,to:200})})},paint(){g(u=>{[330,262,392].forEach((p,S)=>o(u+S*.11,p,.14,.12,{to:p*1.6,wobble:20})),a(u+.34,.25,.25,{from:900,to:300,sharp:.8})})},team(){g(u=>{[["C5",0],["E5",.1],["G5",.2],["C6",.3],["E6",.44]].forEach(([p,S])=>l(u+S,Mt(p),.13,.7));for(let p of["C4","G4","E5"])o(u+.44,Mt(p),.06,.9,{type:"triangle"})})},sparkle(){g(u=>{for(let p=0;p<9;p++)l(u+p*.045,Mt("C6")*Math.pow(2,p/6),.06,.5)})},star(u){g(p=>{["G6","B6","D7"].slice(0,u).forEach((S,y)=>l(p+y*.09,Mt(S),.12,.8))})},record(){g(u=>{[["G5",0],["G5",.12],["G5",.24],["C6",.36]].forEach(([p,S])=>o(u+S,Mt(p),.09,S>.3?.7:.11,{type:"square"})),l(u+.36,Mt("E6"),.1,1),l(u+.36,Mt("G6"),.08,1)})},ready(){g(u=>o(u,660,.1,.16,{type:"triangle"}))},go(){g(u=>{o(u,990,.14,.3,{type:"triangle"}),l(u,Mt("E7"),.06,.4)})},puff(){g(u=>a(u,.09,.07,{kind:"highpass",from:2400}))},splat(){g(u=>{o(u,1e3,.07,.16,{to:320}),a(u+.12,.2,.3,{from:1300,to:420,sharp:.9}),o(u+.13,400,.13,.15,{type:"triangle",to:250,wobble:30})})},deflect(){g(u=>{o(u,880,.12,.09,{type:"triangle",to:1320}),l(u+.06,Mt("E7"),.07,.3)})},tick(){g(u=>o(u,1250,.08,.05,{type:"triangle"}))},whistle(){g(u=>{for(let[p,S]of[[0,.2],[.27,.55]])for(let y=0;y<S;y+=.034)o(u+p+y,y%.068<.03?2500:2700,.07,.034,{type:"square"})})},reveal(){g(u=>{l(u,Mt("C6"),.14,2.4),l(u+.14,Mt("G6"),.09,1.8),l(u+.3,Mt("C7"),.07,1.6);for(let p of["C4","G4","C5","E5"])o(u+.2,Mt(p),.035,3.2);for(let p=0;p<12;p++)o(u+.4+Math.random()*1.6,2600+Math.random()*3600,.014,.5)})}}}var Mr=.06,Yd=new Ue("#f3f7ff"),Zd=new Ue("#cfe2ff"),qd={chef:{body:[.062,.92,1],neck:.104,head:.046,scarf:[.104,.033,.0105,.05,.28],arm:[.053,.088],buttons:[.5,.15],eyes:[.36,1],cheek:.0092,stand:.014,top:.245},lang:{body:[.045,.95,1],waist:[.094,.035],neck:.131,head:.037,scarf:[.13,.0255,.0085,.074,.1],arm:[.035,.103],buttons:[.35],eyes:[.31,.9],cheek:.007,stand:0,top:.228},rund:{body:[.064,.78,1.14],neck:.08,head:.041,scarf:[.09,.038,.011,.034,.75],arm:[.064,.068],buttons:[.4,.08,-.24],eyes:[.42,1.12],cheek:.0118,stand:0,top:.186}};function Jd(){let i=new kn(ql(Xl(256,41,40,3),2.2));return i.wrapS=i.wrapT=Ti,i.repeat.set(3,2),{snow:new ui({color:Yd,roughness:.9,sheen:1,sheenRoughness:.4,sheenColor:Zd,normalMap:i,normalScale:new me(.3,.3)}),coal:new at({color:"#16181b",roughness:.4}),glint:new Xt({color:"#ffffff"}),carrot:new at({color:"#f07a1c",roughness:.55}),twig:new at({color:"#4d3626",roughness:.9}),felt:new at({color:"#17191c",roughness:.8}),gold:new at({color:"#cfa650",metalness:1,roughness:.28}),tin:new at({color:"#c3ccd6",metalness:1,roughness:.36}),spark:new at({color:"#ff9a00",emissive:"#ff7a00",emissiveIntensity:1.1,roughness:.4}),cheek:new Xt({color:"#ff8d8d",transparent:!0,opacity:.42,depthWrite:!1}),cloth:new at({color:"#fbfbf6",roughness:.9,side:kt})}}function go(i,e,t,n){let r=Math.cos(n);return new D(i.x+r*Math.sin(t)*e.x,i.y+Math.sin(n)*e.y,i.z+r*Math.cos(t)*e.z)}var Jl=i=>new D(i,i,i);function us(i,e,t,n){let r=new yt;return r.position.copy(e),r.rotation.set(-n,t,0,"YXZ"),i.add(r),r}function yy(i,e,t,n,r,s){let o=new yt;if(i==="chef")return s(o,new Pt(.046,.046,.0048,36),t.felt),s(o,new Pt(.0292,.031,.054,36),t.felt).position.y=.029,s(o,new Pt(.0316,.0318,.0105,36),t.gold).position.y=.009,o.position.x=.004,{hat:o,rest:e*.72+e*.8,lean:-.16,lumps:[[.006,.059,.004,.017],[-.03,.008,.024,.013]]};if(i==="rund"){s(o,new Pt(.0265,.0345,.044,32),t.tin).position.y=.022;let l=s(o,new jt(.0345,.0023,8,32),t.tin);l.rotation.x=Math.PI/2,l.position.y=.001;for(let c of[-1,1])s(o,new ft(.0034,10,8),t.gold).position.set(c*.0335,.008,0);return{hat:o,rest:e*.72+e*.6,lean:.2,lumps:[[-.004,.047,.002,.016],[.023,.021,.022,.012]]}}for(let l of[-1,1]){let c=s(o,new ft(.0165,20,14),n);c.scale.x=.6,c.position.set(l*e*1.02,-e,0)}let a=s(o,new jt(e*1.04,.0028,8,32,Math.PI),r);return a.position.y=-e,{hat:o,rest:e*.72+e,lean:.04,lumps:[[-e*1.04,-e+.015,.004,.012],[e*1.04,-e+.014,-.002,.011]]}}var vo=null;function My(){if(vo)return vo;let i=new An;for(let e=0;e<10;e++){let t=e%2?.0068:.0165,n=e/10*Math.PI*2+Math.PI/2;i[e?"lineTo":"moveTo"](Math.cos(n)*t,Math.sin(n)*t)}return i.closePath(),vo=new sr(i,{depth:.003,bevelEnabled:!1}),vo.translate(0,0,-.0015),vo}function $d(i,e){let t=qd[e.kind]?e.kind:"rund",n=qd[t],r=n.head,s=new yt,o=new yt;s.add(o);let a=(te,le,Te)=>{let _e=new Je(le,Te);return _e.castShadow=!0,_e.receiveShadow=!0,te.add(_e),_e},l=i.snow.clone(),c=new at({color:e.wool,roughness:.95}),h=new at({color:e.trim,roughness:.95}),[f,d,m]=n.body,g=new D(f*m,f*d,f*m),M=new D(0,g.y*.95,0),u=a(o,new ft(f,44,30),l);u.scale.set(m,d,m),u.position.copy(M);let p=t==="rund"?.0068:.0056;for(let te of n.buttons)a(o,new ft(p,14,10),i.coal).position.copy(go(M,g.clone().multiplyScalar(.96),0,te));if(n.waist){let[te,le]=n.waist,Te=new D(0,te,0);a(o,new ft(le,40,28),l).position.copy(Te);for(let _e of[.25,-.4])a(o,new ft(.005,14,10),i.coal).position.copy(go(Te,Jl(le*.96),0,_e))}let[S,y,v,A,b]=n.scarf,R=a(o,new jt(y,v,14,36),c);R.rotation.x=Math.PI/2,R.position.y=S;let E=a(o,new Gn(.018,A,.008,2,.003),c);E.position.set(y*.66,S-A*.5-.002,y+.004+Math.sin(b)*A*.4),E.rotation.set(b,0,-.2);let _=new yt;_.position.y=n.neck,o.add(_);let x=new D(0,r*.72,0);a(_,new ft(r,44,30),l).position.copy(x);let w=new yt;_.add(w);let[L,F]=n.eyes;for(let te of[-1,1]){let le=a(w,new ft(.0064*F,18,12),i.coal);le.position.copy(go(x,Jl(r*.95),te*L,.2)),a(w,new ft(.0017*F,10,8),i.glint).position.copy(le.position).add(new D(te*-.0012,.0026,.0052).multiplyScalar(F));let _e=a(us(w,x,te*.74,-.14),new Ci(n.cheek,22),i.cheek);_e.castShadow=!1,_e.position.z=r*1.004}if(t==="chef"){for(let te of[-1,1]){let le=a(us(w,x,te*L,.47),new Gn(.019,.0046,.004,2,.0016),i.coal);le.position.z=r*.975,le.rotation.z=te*.4}if(a(us(w,x,L,.2),new jt(.0108,.0015,8,28),i.gold).position.z=r*.99,e.moustache!==!1)for(let te of[-1,1]){let le=a(us(w,x,te*.2,-.2),new ft(1,16,12),i.felt);le.scale.set(.0155,.0058,.0062),le.position.z=r*.99,le.rotation.z=te*-.42}}if(t==="lang"){for(let te of[-1,1])a(us(w,x,te*L,.2),new jt(.0102,.0013,8,28),i.gold).position.z=r*.985;a(us(w,x,0,.2),new ft(.0016,8,6),i.gold).position.z=r*1;for(let[te,le]of[[.5,.3],[-.45,.2],[.1,-.5]]){let Te=new Pt(9e-4,.0014,.03,6);Te.translate(0,.015,0);let _e=a(_,Te,i.twig);_e.position.set(0,x.y+r*.96,.008),_e.rotation.set(le,0,te)}}let U=new Vs(.0078*(r/.043),.036,18);U.translate(0,.018,0);let q=a(w,U,i.carrot);q.rotation.x=Math.PI/2-.32,q.position.set(0,x.y-.002,r*.9);let W=[];for(let te=-2;te<=2;te++)W.push(a(w,new ft(.0034*(r/.043),12,8),i.coal));w.traverse(te=>{te.isMesh&&te!==q&&(te.castShadow=!1)});let j=t==="rund"?.21:.17;function z(te){W.forEach((le,Te)=>{let _e=Te-2;if(te){let I=Te/W.length*Math.PI*2;le.position.copy(go(x,Jl(r*.98),Math.sin(I)*.1,-.42+Math.cos(I)*.09))}else le.position.copy(go(x,Jl(r*.98),_e*j,-.47+.035*_e*_e))})}z(!1);let fe=new at({roughness:.85,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),ve=new Je(new ft(r*1.012,40,28,Math.PI/2-.98,1.96,Math.PI/2-.95,1.9),fe);ve.position.copy(x),ve.visible=!1,_.add(ve);function Se(te){fe.map&&fe.map.dispose(),fe.map=te,fe.needsUpdate=!0,ve.visible=!!te,w.visible=!te}let{hat:Fe,rest:Le,lean:ee,lumps:B}=yy(t,r,i,c,h,a);Fe.position.y=Le,Fe.rotation.z=ee,_.add(Fe);let H=[],N=(te,[le,Te,_e,I])=>{let T=a(te,new ft(I,14,10),i.snow);T.scale.set(1.15,.7,1.05),T.position.set(le,Te,_e),T.visible=!1,H.push(T)};for(let te of B)N(Fe,te);N(o,[-y*.72,S+v*.75,y*.72,.013]);function Y(te){H.forEach((le,Te)=>{le.visible=Te<te})}let Z=new yt;Z.position.y=x.y+r*1.12,Z.visible=!1,_.add(Z);for(let te=0;te<3;te++){let le=a(Z,My(),i.spark);le.castShadow=!1;let Te=te/3*Math.PI*2;le.position.set(Math.sin(Te)*r*1.55,te*.007,Math.cos(Te)*r*1.55)}let re={};for(let[te,le]of[["left",-1],["right",1]]){let Te=new yt;Te.position.set(le*n.arm[0],n.arm[1],0),o.add(Te);let _e=new Pt(.0022,.003,Mr,8);_e.translate(0,Mr/2,0),a(Te,_e,i.twig);for(let I of[-1,1]){let T=new Pt(.0014,.0018,.018,6);T.translate(0,.009,0);let J=a(Te,T,i.twig);J.position.y=Mr*.78,J.rotation.z=I*.7}re[te]=Te}let ye=a(re.right,new ft(.0155,18,12),i.snow);ye.position.y=Mr+.011,ye.visible=!1;let G=new yt;G.visible=!1,re.left.add(G);let ne=new Pt(.0013,.0013,.075,6);ne.translate(0,Mr+.03,0),a(G,ne,i.twig),a(G,new Qt(.046,.03),i.cloth).position.set(.024,Mr+.05,0);let ce=new Ue("#ffffff");function ae(te){l.color.copy(Yd).lerp(ce,te*.92),l.sheenColor.copy(Zd).lerp(ce,te)}return{root:s,figure:o,head:_,hat:Fe,hatRest:Le,hatLean:ee,dizzy:Z,arms:re,held:ye,flag:G,wool:c,trim:h,nose:q,kind:t,paintColour:ce,stand:n.stand,hideDepth:n.top+.06,hatSlip:r*.56,headHeight:n.neck+r*.72,handHeight:n.arm[1]+Mr+.012,labelHeight:n.top+.022,setMouth:z,setFace:Se,setPaint:ae,setMarks:Y}}var Sy=[1,1,2,3],by=[.05,.075,.11,.16],Ey=[.3,.34,.4,.46];function Kd(i,{phase:e=0,restYaw:t=0}={}){let n={model:i,up:0,speed:0,goal:0,hitAge:-1,wind:0,windGoal:0,cheer:0,cheerGoal:0,peek:!1,nose:1,noseSpeed:0,noseGoal:1,size:1,sizeSpeed:0,sizeGoal:1,paint:0,paintGoal:0,force:0,lean:0,leanGoal:0,dizzy:0,lift:0,look:0,tipAge:-1,hatDrop:0,hatDropGoal:0,isUp:()=>n.up>.6&&n.goal>.5,hit(r=0){n.hitAge=0,n.force=r,i.setMouth(!0),n.windGoal=0},update(r,s){n.speed+=((n.goal-n.up)*240-n.speed*17)*r,n.up+=n.speed*r;let{figure:o,head:a,hat:l,arms:c,held:h,nose:f}=i;i.root.visible=n.up>.01||n.goal>.5,o.position.y=i.stand+(Math.min(n.up,1.15)-1)*i.hideDepth+n.lift;let d=Rt.clamp(1+n.speed*.045,.72,1.32),m=0,g=0;if(n.hitAge>=0){n.hitAge+=r;let y=Math.sin(Math.min(1,n.hitAge/.28)*Math.PI);d*=1-y*Ey[n.force],m=(1-Math.pow(1-Math.min(1,n.hitAge/(.55+n.force*.09)),3))*Math.PI*2*Sy[n.force],g=Math.sin(Math.min(1,n.hitAge/(.55+n.force*.1))*Math.PI),n.hitAge>.95&&(n.hitAge=-1,i.setMouth(!1))}let M=1/Math.sqrt(d);o.scale.set(M,d,M),n.wind+=(n.windGoal-n.wind)*Math.min(1,r*9),n.cheer+=(n.cheerGoal-n.cheer)*Math.min(1,r*6),o.rotation.set(-.2*n.wind,t+m,0);let u=Math.max(0,Math.min(1,n.up));a.rotation.set(0,Math.sin(s*.9+e)*.28*u+n.look,Math.sin(s*2.1+e)*.07*u);let p=0;n.tipAge>=0&&(n.tipAge+=r,p=Math.sin(Math.min(1,n.tipAge/.8)*Math.PI),n.tipAge>.8&&(n.tipAge=-1)),n.hatDrop+=(n.hatDropGoal-n.hatDrop)*Math.min(1,r*9),l.position.y=i.hatRest+g*by[n.force]+p*.03-n.hatDrop*i.hatSlip,l.rotation.x=g*(.7+n.force*.25)+p*.5,l.scale.setScalar(1+n.hatDrop*.24),n.lean+=(n.leanGoal-n.lean)*Math.min(1,r*10),l.rotation.z=i.hatLean+Math.sign(i.hatLean)*n.lean,n.dizzy>0&&(n.dizzy-=r,i.dizzy.rotation.y=s*7.5,i.dizzy.position.y=i.hatRest-.004+Math.sin(s*11)*.003),i.dizzy.visible=n.dizzy>0,c.right.rotation.set(-1.25*n.wind,0,-1.05+.85*n.wind),c.left.rotation.set(0,0,1.05-n.cheer*(.75+Math.sin(s*9+e)*.3)),h.visible=n.wind>.35,n.noseSpeed+=((n.noseGoal-n.nose)*230-n.noseSpeed*9)*r,n.nose=Math.max(.3,n.nose+n.noseSpeed*r);let S=1+(n.nose-1)*.12;f.scale.set(S,n.nose,S),n.sizeSpeed+=((n.sizeGoal-n.size)*190-n.sizeSpeed*12)*r,n.size+=n.sizeSpeed*r,i.root.scale.setScalar(Math.max(.5,n.size)),Math.abs(n.paintGoal-n.paint)>.001&&(n.paint+=(n.paintGoal-n.paint)*Math.min(1,r*8),i.setPaint(n.paint))}};return n}function Qd(i){let e=new Je(new ft(.092,32,14,0,Math.PI*2,0,Math.PI/2),i.snow);return e.castShadow=!0,e.receiveShadow=!0,e.userData.height=.5,e.scale.set(.001,.001,.001),e}function jd(i){let e=new Je(new ft(.021,20,14),i.snow);return e.castShadow=!0,e.visible=!1,e}function ep(i){let t=new Float32Array(1560),n=new Float32Array(520*3),r=new Float32Array(520),s=new Float32Array(520),o=new Float32Array(520*3),a=new Float32Array(520),l=new Float32Array(520),c=new xt;c.setAttribute("position",new _t(t,3)),c.setAttribute("aColour",new _t(n,3)),c.setAttribute("aAlpha",new _t(r,1)),c.setAttribute("aSize",new _t(s,1));let h=new mt({transparent:!0,depthWrite:!1,uniforms:{uScale:{value:1},uSprite:{value:i}},vertexShader:`
      attribute vec3 aColour;
      attribute float aAlpha;
      attribute float aSize;
      uniform float uScale;
      varying vec3 vColour;
      varying float vAlpha;
      void main() {
        vec4 view = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * view;
        gl_PointSize = min(64.0, aSize * uScale / -view.z);
        vColour = aColour;
        vAlpha = aAlpha;
      }`,fragmentShader:`
      uniform sampler2D uSprite;
      varying vec3 vColour;
      varying float vAlpha;
      void main() {
        gl_FragColor = vec4(vColour, texture2D(uSprite, gl_PointCoord).a * vAlpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),f=new hi(c,h);f.frustumCulled=!1;let d=new Ue(.95,.97,1),m=0;return{points:f,material:h,emit(g,M,u,p=.5,S=d){for(let y=0;y<M;y++){let v=m;m=(m+1)%520;let A=Math.random()*Math.PI*2,b=Math.random()*u;t.set([g.x,g.y,g.z],v*3),n.set([S.r,S.g,S.b],v*3),o.set([Math.cos(A)*b,(.3+Math.random())*u*p*2,Math.sin(A)*b],v*3),l[v]=.45+Math.random()*.55,a[v]=l[v],s[v]=.006+Math.random()*.013}c.attributes.aColour.needsUpdate=!0},update(g){for(let M=0;M<520;M++){if(a[M]<=0){r[M]=0;continue}a[M]-=g,o[M*3+1]-=1.5*g;for(let u=0;u<3;u++)o[M*3+u]*=1-Math.min(1,g*2.2),t[M*3+u]+=o[M*3+u]*g;r[M]=Math.max(0,a[M]/l[M])*.85}c.attributes.position.needsUpdate=!0,c.attributes.aAlpha.needsUpdate=!0,c.attributes.aSize.needsUpdate=!0}}}function tp(i){let e=i.getContext("2d"),t=[],n=0,r=0,s=1,o=!1;function a(){s=Math.min(window.devicePixelRatio||1,2),n=i.clientWidth,r=i.clientHeight,i.width=Math.round(n*s),i.height=Math.round(r*s),o=!0}function l(d,m,g,M=2){let u=[{angle:0,distance:0,radius:1}],p=9+Math.floor(Math.random()*5);for(let v=0;v<p;v++)u.push({angle:v/p*Math.PI*2+Math.random()*.5,distance:.6+Math.random()*.5,radius:.22+Math.random()*.3});for(let v=0;v<9;v++)u.push({angle:Math.random()*Math.PI*2,distance:1.25+Math.random()*.8,radius:.04+Math.random()*.1});let S=[];for(let v=0;v<4;v++)S.push({x:(Math.random()*2-1)*.75,length:.7+Math.random()*1.5,width:.1+Math.random()*.13,delay:Math.random()*.35});let y=[];for(let v=0;v<6;v++)y.push({x:(Math.random()*2-1)*.6,y:(Math.random()*2-1)*.6,radius:.12+Math.random()*.2});t.push({x:d,y:m,size:g,life:M,age:0,blobs:u,drips:S,clumps:y})}let c=document.createElement("canvas"),h=c.getContext("2d");function f(d){if(!(!t.length&&!o)){e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,i.width,i.height),o=t.length>0,(c.width!==i.width||c.height!==i.height)&&(c.width=i.width,c.height=i.height);for(let m=t.length-1;m>=0;m--){let g=t[m];if(g.age+=d,g.age>=g.life){t.splice(m,1);continue}let M=Math.min(1,g.age/.11)-1,u=(.5+.5*(1+2.4*M*M*M+1.4*M*M))*g.size,p=Math.max(0,(g.age-.55)/(g.life-.55));h.setTransform(1,0,0,1,0,0),h.clearRect(0,0,c.width,c.height),h.setTransform(s,0,0,s,0,0),h.translate(g.x,g.y+p*p*g.size*1.7),h.shadowColor="rgba(140, 180, 255, 0.5)",h.shadowBlur=g.size*.14,h.fillStyle="#f5f9ff",h.beginPath();for(let S of g.drips){let y=Math.min(1,Math.max(0,g.age-S.delay)/1.1),v=S.width*u;Wh(h,S.x*u-v/2,0,v,(.5+S.length*y)*u,v/2)}for(let S of g.blobs){let y=Math.cos(S.angle)*S.distance*u,v=Math.sin(S.angle)*S.distance*u;h.moveTo(y+S.radius*u,v),h.arc(y,v,S.radius*u,0,Math.PI*2)}h.fill(),h.shadowBlur=0,h.fillStyle="rgba(190, 212, 246, 0.16)";for(let S of g.clumps)h.beginPath(),h.arc(S.x*u,S.y*u,S.radius*u,0,Math.PI*2),h.fill();e.globalAlpha=1-p*p,e.drawImage(c,0,0)}e.globalAlpha=1}}return{add:l,draw:f,resize:a,clear:()=>{t.length=0},size:()=>({width:n,height:r})}}var np=.17;function ip(i){return{gold:new at({color:"#dbb25c",metalness:1,roughness:.24,emissive:"#7a5512",emissiveIntensity:.4}),starGold:new at({color:"#f2c766",metalness:.6,roughness:.3,emissive:"#c98a1e",emissiveIntensity:.85}),wood:new at({color:"#a8713a",roughness:.7}),steel:new at({color:"#c8d0da",metalness:1,roughness:.34,side:kt}),snow:new at({color:"#f3f7ff",roughness:.9}),paint:new at({color:i,roughness:.3,emissive:i,emissiveIntensity:.3})}}function vn(i,e,t,n){let r=new Je(e,t);return r.castShadow=n,i.add(r),r}function Yh(i,{shadow:e=!0}={}){let t=new yt;vn(t,new Pt(.0048,.0048,.088,10),i.wood,e).position.y=.026,vn(t,new jt(.0115,.0038,8,20),i.wood,e).position.y=.079,vn(t,new Pt(.0068,.0092,.016,12),i.gold,e).position.y=-.016;let n=vn(t,new Gn(.076,.066,.006,3,.003),i.gold,e);n.position.set(0,-.052,.004),n.rotation.x=.16;for(let s of[-1,1]){let o=vn(t,new Gn(.006,.062,.015,2,.002),i.gold,e);o.position.set(s*.036,-.051,.0095),o.rotation.x=.16}let r=vn(t,new ft(.03,20,14),i.snow,e);return r.scale.set(1.05,.82,.42),r.position.set(0,-.05,.012),r.rotation.x=.16,t}function rp(i){let e=new yt,t=.031,n=l=>.032+(l+t)/(t*2)*.011;vn(e,new Pt(n(t),n(-t),t*2,32,1,!0),i.steel,!0);let r=vn(e,new Ci(n(-t),28),i.steel,!0);r.rotation.x=Math.PI/2,r.position.y=-t;let s=vn(e,new jt(n(t),.0026,8,32),i.steel,!0);s.rotation.x=Math.PI/2,s.position.y=t;let o=vn(e,new Ci(n(t)-.0012,32),i.paint,!1);o.rotation.x=-Math.PI/2,o.position.y=t-.005;for(let[l,c]of[[.35,.034],[1.15,.02],[-.75,.027],[2.7,.022],[-2.2,.03]]){let h=vn(e,new ft(.0078,12,10),i.paint,!1);h.scale.set(1,c/.0156,.55);let f=t-c*.45;h.position.set(Math.sin(l)*(n(f)+.002),f,Math.cos(l)*(n(f)+.002)),h.rotation.y=l}let a=vn(e,new jt(n(t)+.001,.0017,6,28,Math.PI),i.steel,!0);return a.position.y=t,a.rotation.x=-.55,e}function sp(i){let e=new An;for(let r=0;r<12;r++){let s=r%2?.027:.052,o=r/12*Math.PI*2+Math.PI/2;e[r?"lineTo":"moveTo"](Math.cos(o)*s,Math.sin(o)*s)}e.closePath();let t=new sr(e,{depth:.011,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004,bevelSegments:3});t.center();let n=new yt;return vn(n,t,i.starGold,!0),n}var _o=40,op=new D(0,1,0),wy=[1,1.9,2.9,4.2],Ty=1.8,ap=7,lp=6,Zh=.55,Ay=5,Ry=3.2,Cy=8,Py=4,cp=15,hp=1.4,Jh=.62,up=.55,$h=new Ue("#ffd98a"),Ni=i=>i>=8?3:i>=5?2:i>=3?1:0,Iy=[26,34,44,56],Ly=[.5,.6,.7,.85],Dy=[0,8,16,26],Uy=[0,.3,.65,1],Kh=[1,1.3,1.5],$l=i=>Math.max(0,Math.min(1,i)),xo=i=>i[Math.floor(Math.random()*i.length)];function fp(i){let{camera:e,cast:t,balls:n,puffs:r,splats:s,sound:o,show:a,toys:l,paint:c}=i,h=[],f=[],d=[],m=new D,g=new D,M=new Vt,u=new Kt,p=new Ri,S=new an(op,-.03),y=new D,v=null,A=!1,b=0,R=0,E=0,_=0,x=0,w=0,L=0,F=0,U=-10,q=99,W=!1,j=null,z=null,fe=0,ve=-1,Se=0,Fe=0,Le=0,ee=!1,B=0,H="",N=0,Y="none",Z=0,re=()=>!!(v&&v.gentle),ye=()=>re()?Ry:Ty,G=O=>{let{root:ie,figure:xe,headHeight:Ee}=O.model;return ie.position.clone().add(new D(0,(xe.position.y+Ee)*ie.scale.y,0))},ne=O=>{let{root:ie,figure:xe,handHeight:Ee}=O.model;return ie.position.clone().add(new D(.05,xe.position.y+Ee,.02).multiplyScalar(ie.scale.y))};function P(O){return m.copy(O).project(e),{x:(m.x*.5+.5)*i.size.width,y:(-m.y*.5+.5)*i.size.height,scale:i.size.height/(2*Math.tan(Rt.degToRad(e.fov/2))*Math.max(.05,e.position.distanceTo(O)))}}function ce(O){let ie=n.find(xe=>!xe.visible);return ie&&(ie.visible=!0,ie.scale.setScalar(1),ie.material=O),ie}let ae=(O,ie)=>d.push({at:b+O,action:ie});function te(O){O.winding=-1,O.actor.windGoal=0,O.cocky=0,O.actor.sizeGoal=1,O.nose=0,O.actor.noseGoal=1}function le(O,ie){v=O,A=!0,j=ie,b=0,R=0,E=0,_=0,x=.3,w=0,L=0,F=0,U=-10,q=99,W=!1,fe=0,Fe=0,Le=0,ee=!1,H=O.lesson?"tap":"",N=0,Y=O.lesson?"due":"none",d.length=0,o.hurry(!1);for(let xe of t)xe.until=0,xe.rest=.2+Math.random()*.5,xe.throwAt=-1,te(xe),xe.actor.goal=0,xe.actor.cheerGoal=0,xe.actor.paintGoal=0,xe.taken=0,xe.actor.leanGoal=0,xe.model.setMarks(0);a.score(0),a.stars(0),a.time(1),a.streak(0,0,0),a.rush(!1)}function Te(){A=!1;for(let O of[...h,...f])O.mesh.visible=!1;h.length=0,f.length=0,d.length=0,z&&(z.model.visible=!1,z=null),ve=-1,l.sweep.visible=!1,Fe=0,Le=0,a.power("farbe",0),a.power("stern",0),a.streak(0,0,0),a.rush(!1),L=0;for(let O of t)te(O)}function _e(O){let ie=b<Le?O*2:O;R+=ie,a.score(R);let xe=v.stars.filter(Ee=>R>=Ee).length;return xe>E&&(E=xe,a.stars(E),o.star(E)),!ee&&v.record>0&&R>v.record&&(ee="unsaid"),ie}function I(){let O=_e(75);o.team(),a.shake(),a.call("Ganzes Team in Firmenfarbe! +"+O,2,i.teamLine);for(let ie of t)r.emit(G(ie),34,.8,1,c.colour);ae(1.8,()=>{for(let ie of t)ie.actor.paintGoal=0})}function T(O,ie,{painted:xe=!1,shovel:Ee=!1,quiet:Re=!1}={}){_++,O.winding=-1,O.until=b+.5,O.rest=1;let ze=Ee?30:O.points,ge="";if(!Ee){let bt=Ni(L);L=b-U<ye()?L+1:1,F=Math.max(F,L),ze+=Math.min(25,(L-1)*5),Ni(L)>bt&&o.heat(Ni(L))}U=b,O.cocky&&(ze+=30*O.cocky,O.cocky=0,O.actor.sizeGoal=1,ge="Revanche!"),H==="tap"&&(H="",a.call("Los!"),o.go()),O.taken+=1,O.actor.leanGoal=Math.min(.42,O.taken*.06),O.model.setMarks(Math.floor(O.taken/2)),O.nose>=3&&(O.nose=0),O.nose+=1,O.actor.noseGoal=wy[O.nose];let we=O.nose===3;we?(ze+=30,ge="Lange Nase!",o.longNose()):o.nose(O.nose);let k=xe&&O.actor.paintGoal<.5;k&&(O.actor.paintGoal=1,ze+=15);let pe=_e(ze),$=we?3:Ee?2:Ni(L);O.actor.hit($),(we||Ee)&&(O.actor.dizzy=1.7),r.emit(ie,Iy[$],Ly[$]),$&&r.emit(ie,Dy[$],.6,.8,$h),xe&&r.emit(ie,22,.55,.6,c.colour),$===3&&a.shake(!0),o.hit(Ee?1:L,O.model.kind);let oe=P(ie);a.float("+"+pe,oe.x,oe.y-28,"punkt h"+(Ee?1:Ni(L))),ge&&a.float(ge,oe.x,oe.y-62,"bonus");let Pe=k&&t.every(bt=>bt.actor.paintGoal>.5),{lines:Ae}=O,Ve=Re||Pe?"":we?Ae.nose:Ee?Ae.shovel:k?Ae.paint:Math.random()<.5?xo(Ae.hit):"";Ve&&a.float(Ve,oe.x,oe.y-100,"spruch"),Pe&&I()}function J(O,ie){O.actor.goal<.5&&O.model.root.position.copy(xo(O.places)),O.actor.goal=1,O.until=Math.max(O.until,b+ie),O.throwAt=-1,O.winding=-1,O.actor.windGoal=0,O.model.setMouth(!0)}function he(){let{kind:O,model:ie}=z;if(r.emit(ie.position,26,.5,.8,$h),ie.visible=!1,z=null,O==="schaufel"){o.shovel(),a.call("Schneeschaufel!"),ve=0,Se=0;let xe=xo(t);for(let Ee of t)J(Ee,1.3),m.copy(Ee.model.root.position).project(e),ae(Jh*(1.3-m.x)/2.6,()=>T(Ee,G(Ee),{shovel:!0,quiet:Ee!==xe}));ae(Jh*.5,a.shake)}else O==="farbe"?(Fe=b+ap,o.paint(),a.call("Farbe frei!")):(Le=b+lp,o.sparkle(),a.call("Sternstunde!",2,"Alles z\xE4hlt doppelt"))}function de(O,ie){if(!A)return;if(z){let pe=P(z.model.position);if(Math.hypot(pe.x-O,pe.y-ie)<Math.max(52,pe.scale*.075)){he();return}}for(let pe=0;pe<f.length;pe++){let $=f[pe],oe=P($.mesh.position);if(Math.hypot(oe.x-O,oe.y-ie)<44+oe.scale*.03){r.emit($.mesh.position,18,.45),$.mesh.visible=!1,f.splice(pe,1),o.deflect(),a.float("Abgewehrt! +"+_e(10),O,ie-30,"punkt");return}}if(w>0)return;let xe=b<Fe,Ee=Ni(L),Re=ce(xe?c.ball:Ee>=2?i.goldBall:i.snowBall);if(!Re)return;Re.scale.setScalar(1+Ee*.2),w=.15;let ze=null,ge=Math.max(58,i.size.height*.085);for(let pe of t){if(pe.actor.goal<.5||pe.actor.up<.3)continue;let $=P(G(pe)),oe=Math.hypot($.x-O,$.y+8-ie);oe<ge&&(ge=oe,ze=pe)}let we=new D;if(ze)we.copy(G(ze));else{let pe=new no;pe.setFromCamera(new me(O/i.size.width*2-1,-(ie/i.size.height)*2+1),e),pe.ray.intersectPlane(new an(op,-.05),we)||we.copy(e.position).addScaledVector(pe.ray.direction,2)}let k=e.localToWorld(new D(.05,-.12,-.42));h.push({mesh:Re,from:k,to:we,target:ze,painted:xe,hot:Ee,age:0,span:.24+k.distanceTo(we)*.06}),o.swoosh()}function ue(O){let ie=ce(i.snowBall);if(!ie)return;let xe=Kh[O.cocky||0];ie.scale.setScalar(xe);let Ee=re()||Y==="due";Y==="due"&&(Y="flying"),f.push({mesh:ie,from:ne(O),member:O,size:xe,slow:Ee,age:0,span:Ee?1.9:.82}),o.swoosh()}function ke(O){z={kind:O,model:l[O],age:0,from:i.boxTop.clone(),to:i.toySpot(),landed:!1},z.model.visible=!0,o.toy()}function Ce(O){if(!z)return;z.age+=O;let{model:ie}=z;if(z.age<Zh){let ze=z.age/Zh;ie.position.lerpVectors(z.from,z.to,ze),ie.position.y+=Math.sin(Math.PI*ze)*.2+ze*.085,ie.rotation.set(-.4,ze*12.566,.2),ie.scale.setScalar(hp*(.4+.6*ze));return}z.landed||(z.landed=!0,r.emit(z.to,16,.35),o.land());let xe=z.age-Zh;ie.position.copy(z.to),ie.position.y+=.085+Math.sin(xe*3.2)*.01;let Ee=Math.atan2(e.position.x-z.to.x,e.position.z-z.to.z);ie.rotation.set(-.4,Ee+Math.sin(xe*2.4)*.55,.2),ie.scale.setScalar(hp*(1+Math.exp(-xe*6)*Math.sin(xe*22)*.25));let Re=(re()?Cy:Ay)-xe;ie.visible=Re>1.2||Math.floor(Re*9)%2===0,Re<=0&&(ie.visible=!1,z=null)}function Ne(O){if(ve<0)return;ve+=O;let ie=ve/Jh;if(ie>=1){ve=-1,l.sweep.visible=!1;return}let xe=Math.tan(Rt.degToRad(e.fov/2))*up,Ee=xe*e.aspect;g.set(Rt.lerp(Ee*1.3,-Ee*1.3,ie),-xe*.4+Math.sin(Math.PI*ie)*xe*.18,-up),l.sweep.position.copy(e.localToWorld(g)),u.set(-.3,0,Rt.lerp(-.8,.8,ie)),l.sweep.quaternion.copy(e.quaternion).multiply(M.setFromEuler(u)),l.sweep.scale.setScalar(xe*1.02/np),l.sweep.visible=!0,Se+=O*300,p.origin.copy(e.position),p.direction.copy(l.sweep.position).sub(e.position).normalize(),Se>=1&&p.intersectPlane(S,y)&&(r.emit(y,Math.floor(Se),.7,.9),Se-=Math.floor(Se))}function tt(O){w-=O;for(let ge=h.length-1;ge>=0;ge--){let we=h[ge];we.age+=O;let k=Math.min(1,we.age/we.span);if(we.mesh.position.lerpVectors(we.from,we.to,k),we.mesh.position.y+=Math.sin(Math.PI*k)*.07,we.hot>=2&&!we.painted&&r.emit(we.mesh.position,1,.1,.2,$h),k<1)continue;we.mesh.visible=!1,h.splice(ge,1);let{target:pe}=we;pe&&pe.actor.goal>.5&&pe.actor.up>.5&&pe.actor.hitAge<0?T(pe,we.to,{painted:we.painted}):(r.emit(we.to,10,.3,.5,we.painted?c.colour:void 0),o.puff())}for(let ge=f.length-1;ge>=0;ge--){let we=f[ge];we.age+=O;let k=Math.min(1,we.age/we.span);if(we.mesh.position.lerpVectors(we.from,e.position,k*k*.9),we.mesh.position.y+=Math.sin(Math.PI*k)*.05,k<1)continue;let pe=P(we.mesh.position);we.mesh.visible=!1,f.splice(ge,1);let{width:$,height:oe}=i.size,Pe=Rt.clamp(pe.x,$*.25,$*.75),Ae=Rt.clamp(pe.y,oe*.3,oe*.6);if(s.add(Pe,Ae,Math.min($,oe)*.2*we.size,1.9),o.splat(),a.shake(),a.float("Treffer von "+we.member.name+"!",Pe,Ae,"treffer"),A){let Ve=we.member;Ve.cocky=Math.min(Kh.length-1,(Ve.cocky||0)+1),Ve.actor.sizeGoal=Kh[Ve.cocky],L=0}}if(B+=(Uy[A?Ni(L):0]-B)*Math.min(1,O*2.5),Ne(O),!A)return;if(H==="tap"){N+=O;let ge=t[t.length-1];N>.6&&ge.actor.goal<.5&&(ge.model.root.position.copy(ge.places[ge.places.length-1]),ge.actor.goal=1,o.pop()),ge.until=1.5,N>9&&(H="");return}b+=O;for(let ge of d.filter(we=>b>=we.at))d.splice(d.indexOf(ge),1),ge.action();L>0&&b-U>=ye()&&(L=0),a.streak(L,Ni(L),L>1?1-(b-U)/ye():0),ee==="unsaid"&&a.call("Neuer Rekord!",1.5)&&(ee="said",o.record()),a.time(Math.max(0,1-b/_o)),a.power("farbe",$l((Fe-b)/ap)),a.power("stern",$l((Le-b)/lp));let ie=_o-b;if(ie<=10&&!W&&(W=!0,v.gentle?a.call("Noch zehn Sekunden"):(o.hurry(!0),o.rush(),a.rush(!0),a.call("Endspurt!"))),!v.gentle&&ie<=5&&Math.ceil(ie)!==q&&ie>0&&(q=Math.ceil(ie),o.tick()),b>=_o){let ge={score:R,stars:E,hits:_,streak:F};Te(),j&&j(ge);return}!z&&fe<v.drops.length&&b>=v.drops[fe][0]&&(ke(v.drops[fe][1]),fe++),Ce(O),x+=O;let xe=1-$l(b/(v.number===1?10:4)),Ee=v.gentle?1-v.lift*$l((b-cp)/(_o-cp)):W?.68:1,Re=v.pace*Ee*(1+xe*(v.number===1?.9:.4));Z=Re;let ze=t.filter(ge=>ge.actor.goal>.5).length;if(x>Re&&ze<t.length){let ge=t.filter(we=>we.actor.goal<.5&&we.rest<=0);if(ge.length){let we=xo(ge),k=xo(we.places);we.model.root.position.copy(k),we.actor.goal=1,we.until=b+(v.stay+Math.random())*we.style.stay*(1+xe*.5);let pe=(v.throws+b/_o*.3)*we.style.throws;if(we.throwAt=b>v.calm&&Math.random()<pe?b+.5+Math.random()*.5:-1,x=0,o.pop(),we.cocky){let $=P(k.clone().setY(k.y+we.model.headHeight*1.3));a.float(we.lines.cocky,$.x,$.y-96,"spruch"),o.cocky()}}}for(let ge of t)ge.rest-=O,!(ge.actor.goal<.5)&&(ge.throwAt>0&&b>=ge.throwAt&&ge.actor.hitAge<0&&(ge.winding=0,ge.actor.windGoal=1,ge.throwAt=-1),ge.winding>=0&&(ge.winding+=O,ge.until=Math.max(ge.until,b+.35),ge.winding>ge.style.windup&&(ue(ge),ge.winding=-1,ge.actor.windGoal=0)),b>=ge.until&&ge.winding<0&&(ge.actor.goal=0,ge.rest=.45,ge.nose>=3&&(ge.nose=0,ge.actor.noseGoal=1)))}return{start:le,stop:Te,tap:de,update:tt,launchAt:ue,toScreen:P,headOf:G,handOf:ne,isRunning:()=>A,score:()=>R,stars:()=>E,incoming:()=>f.map(O=>P(O.mesh.position)),hint:()=>{if(!A)return null;let O=t[t.length-1];if(H==="tap")return O.actor.goal>.5&&O.actor.up>.6?{text:"Antippen",...P(G(O))}:null;let ie=f.find(Ee=>Ee.slow);if(ie)return{text:"Wegtippen",...P(ie.mesh.position)};if(!re()||_>=Py)return null;let xe=t.find(Ee=>Ee.actor.goal>.5&&Ee.actor.up>.6&&Ee.actor.hitAge<0);return xe?{text:"Antippen",...P(G(xe))}:null},toy:()=>z&&z.model.visible?{kind:z.kind,landed:z.landed,...P(z.model.position)}:null,state:()=>({time:b,streak:L,pace:Z,paint:b<Fe,double:b<Le,noses:t.map(O=>O.nose),cocky:t.map(O=>O.cocky||0),taken:t.map(O=>O.taken)}),warmth:()=>B,skipLesson:()=>{H="",Y="none"},setStreak:O=>{L=O,U=b},dropToy:O=>{A&&!z&&ke(O)}}}var Sr={schaufel:{name:"Schneeschaufel",tag:"Schaufel antippen",hint:"Sie fliegt aus der Schachtel. Antippen, und das ganze Team bekommt eine Ladung Schnee ab."},farbe:{name:"Farbeimer",tag:"Farbe antippen",hint:"Antippen, dann f\xE4rbt jeder Treffer einen Schneemann. Alle drei gef\xE4rbt: Bonus."},stern:{name:"Zimtstern",tag:"Stern antippen",hint:"Antippen, dann z\xE4hlt sechs Sekunden lang alles doppelt."}},Kl=[{title:"Schneeballschlacht",neu:"",drops:[],pace:.62,stay:1.5,throws:.45,calm:6,stars:[100,600,1600]},{title:"Die Schneeschaufel",neu:"schaufel",drops:[[8,"schaufel"],[24,"schaufel"]],pace:.58,stay:1.4,throws:.5,calm:2,stars:[150,750,1700]},{title:"Der Farbeimer",neu:"farbe",drops:[[6,"farbe"],[16,"schaufel"],[25,"farbe"]],pace:.55,stay:1.35,throws:.52,calm:2,stars:[200,800,1800]},{title:"Die Sternstunde",neu:"stern",drops:[[5,"farbe"],[12,"stern"],[19,"schaufel"],[26,"farbe"],[32,"stern"]],pace:.52,stay:1.3,throws:.55,calm:2,stars:[250,900,2100]}],yo={pace:1.7,stay:1.7,throws:.35,lift:.25,stars:.6};function fs(i,e=!1){let t=Kl[Kl.length-1],n=i-Kl.length,r=n<=0?{...Kl[Math.max(0,i-1)],number:i}:{...t,number:i,title:"Alles erlaubt",neu:"",pace:Math.max(.4,t.pace-n*.02),stay:Math.max(1,t.stay-n*.05)};if(!e)return r;let s=n<=0?r:t;return{...r,gentle:!0,lift:yo.lift,pace:s.pace*yo.pace,stay:s.stay*yo.stay,throws:r.throws*yo.throws,calm:r.number===1?14:6,stars:r.stars.map(o=>Math.round(o*yo.stars/50)*50)}}function dp(i,e){return i.number===1&&i.gentle?"Das Team von "+e+` l\xE4dt zur Schneeballschlacht ein. So geht es:
1. Einen Schneemann antippen: Der Schneeball fliegt von allein.
2. Kommt ein Schneeball angeflogen: antippen, dann ist er weg.
3. Die Runde dauert 40 Sekunden. Verlieren kann man nicht.`:i.number===1?"Das Team von "+e+" fordert zur Schneeballschlacht heraus. Schneem\xE4nner antippen, bevor sie werfen. 40 Sekunden f\xFCr drei Sterne.":i.neu?"Neu: "+Sr[i.neu].name+". "+Sr[i.neu].hint:i.gentle?"Schaufel, Farbeimer und Zimtstern fliegen aus der Schachtel. Das Tempo bleibt gem\xFCtlich.":"Schaufel, Farbeimer und Zimtstern fliegen aus der Schachtel, und die Schneem\xE4nner werden schneller."}var pp=["Schneeball-Azubi","Schneeball-Geselle","Schneeball-Profi","Schneeball-Legende"];function mp(i){let e={runde:1,rekord:0};try{let t=JSON.parse(localStorage.getItem(i)||"null");t&&Number.isInteger(t.runde)&&t.runde>=1&&t.runde<1e3&&(e.runde=t.runde),t&&Number.isFinite(t.rekord)&&t.rekord>=0&&(e.rekord=Math.round(t.rekord))}catch{}return e}function Ql(i,e){try{localStorage.setItem(i,JSON.stringify({runde:e.runde,rekord:e.rekord}))}catch{}}var Ny=[["Sabine K.",2415],["Thomas M.",2180],["Emre Y.",1975],["Julia",1840],["Der Einkauf",1620],["Markus B.",1430],["Anja S.",1210],["Kai",980],["Petra L.",760],["Team Lager",540],["Jonas",320]],Fy=/^[A-Za-zÀ-ÖØ-öø-ÿĀ-ž0-9 .'-]{2,20}$/,By=7e3,Mo=i=>String(i||"").replace(/\s+/g," ").trim().slice(0,20),jl=i=>Fy.test(i)&&/[A-Za-zÀ-ÖØ-öø-ÿĀ-ž]/.test(i);function gp(i){let e=String(i||"").trim().split(/\s+/).filter(Boolean);if(!e.length||/^(herr|frau|dr\.?|prof\.?|familie)$/i.test(e[0]))return"";let t=e.length>1?`${e[0]} ${e[e.length-1][0].toUpperCase()}.`:e[0];return jl(Mo(t))?Mo(t):""}function vp(i){let e=new Uint8Array(i);return crypto.getRandomValues(e),Array.from(e,t=>t.toString(16).padStart(2,"0")).join("")}function Oy(){if(crypto.randomUUID)return crypto.randomUUID();let i=vp(16);return`${i.slice(0,8)}-${i.slice(8,12)}-4${i.slice(13,16)}-8${i.slice(17,20)}-${i.slice(20,32)}`}async function Qh(i,e,t,{keepalive:n=!1}={}){let r=new AbortController,s=setTimeout(()=>r.abort(),By);try{let o={"Content-Type":"application/json",apikey:i.key};i.key.startsWith("eyJ")&&(o.Authorization=`Bearer ${i.key}`);let a=await fetch(`${i.url}/rest/v1/rpc/${e}`,{method:"POST",headers:o,body:JSON.stringify(t),signal:r.signal,keepalive:n}),l=await a.json().catch(()=>null);if(!a.ok)throw new Error(l&&typeof l.message=="string"?l.message:"nicht_erreichbar");return l}catch(o){throw new Error(o.name==="AbortError"||o instanceof TypeError?"nicht_erreichbar":o.message)}finally{clearTimeout(s)}}function _p({kind:i,key:e,backend:t}){let n=`schneeball-liste-1-${e}`,r=null;try{let c=JSON.parse(localStorage.getItem(n)||"null");c&&typeof c.name=="string"&&typeof c.geraet=="string"&&typeof c.geheim=="string"&&(r=c)}catch{}let s=()=>{try{r?localStorage.setItem(n,JSON.stringify(r)):localStorage.removeItem(n)}catch{}};function o(c){let h=Ny.map(([d,m])=>({name:d,score:m,me:!1}));r&&h.push({name:r.name,score:r.punkte,me:!0}),h.sort((d,m)=>m.score-d.score||Number(d.me)-Number(m.me)),h.forEach((d,m)=>{d.rank=m+1});let f=h.find(d=>d.me)||null;return{rows:h.slice(0,10),total:h.length,me:f?{rank:f.rank,name:f.name,score:f.score}:null,wouldBe:c?h.filter(d=>!d.me&&d.score>=c).length+1:null,open:!0,end:""}}let a=(c,h)=>Qh(t,c,h),l=c=>({rows:(c.stand||[]).map(h=>({rank:h.platz,name:String(h.name),score:h.punkte,me:!!h.ich})),total:c.teilnehmer||0,me:c.ich?{rank:c.ich.platz,name:String(c.ich.name),score:c.ich.punkte}:null,wouldBe:c.waere||null,open:c.offen!==!1,end:typeof c.ende=="string"?c.ende:""});return{kind:i,key:e,entered:()=>r?r.name:"",best:()=>r?r.punkte:0,async load(c=0){if(i==="beispiel")return o(c);let h={firma:e};r&&(h.geraet=r.geraet),c&&(h.punkte=c);let f=l(await a("bestenliste",h));return r&&!f.me&&(r=null,s()),f},async enter(c,h,f){let d=Mo(c);if(!jl(d))throw new Error("name_ungueltig");let m=r?{...r,name:d}:{geraet:Oy(),geheim:vp(24),name:d,punkte:0};if(i==="beispiel")return r={...m,punkte:Math.max(m.punkte,h)},s(),o(0);let g=await a("punkte_melden",{firma:e,geraet:m.geraet,geheim:m.geheim,name:d,punkte:h,runde:f});return r={...m,punkte:Math.max(m.punkte,h)},s(),l(g)},async leave(){r&&(i==="echt"&&await a("eintrag_loeschen",{firma:e,geraet:r.geraet,geheim:r.geheim}),r=null,s())}}}var jh={name_ungueltig:"Bitte 2 bis 20 Zeichen: Buchstaben, Ziffern, Punkt oder Bindestrich.",beendet:"Die Aktion ist beendet. Die Liste bleibt, wie sie ist.",zu_schnell:"Einen Moment noch, dann klappt es.",zu_viele_anfragen:"Gerade sind es zu viele Eintr\xE4ge von diesem Anschluss. Bitte sp\xE4ter noch einmal.",unglaubwuerdig:"Diese Punktzahl nimmt die Liste nicht an.",liste_voll:"Die Liste ist voll.",nicht_erlaubt:"Dieser Eintrag geh\xF6rt zu einem anderen Ger\xE4t."};var ky="schneeball-akquise-2";function xp({brand:i,backend:e,search:t}){let n=new URLSearchParams(t),r=!!(i&&e)&&!navigator.webdriver&&n.get("liste")!=="1"&&n.get("logo")!=="lokal";try{r&&localStorage.getItem(ky)!==null&&(r=!1)}catch{}let s=new Set;return o=>{!r||s.has(o)||(s.add(o),Qh(e,"vorschau_zaehlen",{marke:i,schritt:o},{keepalive:!0}).catch(()=>{}))}}var It=window.GRUSS,Do=!!window.GRUSS_VORSCHAU,wo=window.GRUSS_BASIS||"",mc="weihnachtsgruss-vorschau-3",Rr="schneeball-1",zy=[["#7a1422","Bordeaux"],["#0f3d2e","Tannengr\xFCn"],["#14274f","Nachtblau"],["#0d5560","Petrol"],["#1b1d20","Schwarz"],["#e9e1d0","Elfenbein"]],Hy="#f1e9d6",cc=.32,yp=.9,ec=.95,eu=1.42,Oi=1.85,tc=[3.15,3.4,3.7],Gy=4.5,Mp=3.5,qt={tall:2.6,round:5.4,all:8.5,card:9.9},Vy=["Zeigt sich nur kurz. Z\xE4hlt dreifach.","Taucht oft auf. Wirft schnell.","Bleibt lange stehen. Wirft selten."],Wy=["chef","lang","rund"],Sp=[{hit:["Nicht auf den Zylinder!","Das gibt Revanche!","Hier bestimme ich!"],nose:"Meine sch\xF6ne Nase!",paint:"Die Farbe kenne ich doch!",shovel:"Wer hat die Schaufel liegen lassen?",cocky:"Chefsache!"},{hit:["Na warte!","Hey!","Guter Wurf!"],nose:"Ich schw\xF6re, die war schon so!",paint:"Steht mir das?",shovel:"Das ist unfair!",cocky:"Volltreffer!"},{hit:["Ich war abgelenkt!","Aua!","Das z\xE4hlt nicht!"],nose:"Nicht die Karotte!",paint:"Sogar der Eimer!",shovel:"Schon wieder Schnee!",cocky:"Ha!"}],Xy=[{stay:.8,windup:.62,throws:1},{stay:1,windup:.48,throws:1.15},{stay:1.25,windup:.7,throws:.7}],qy=["Serie","L\xE4uft!","Schneesturm!","Lawine!"],Yy="\u201EEndlich alle im Corporate Design!\u201C",bp=["Na gut. Pause!","Die Schaufel war unfair!","Die Farbe geht nie wieder raus!","Das waren ja Sternstunden!","Wir \xFCben noch."],Co=window.matchMedia("(prefers-reduced-motion: reduce)").matches,jn=new URLSearchParams(location.search).get("tempo")==="ruhig",se=i=>document.getElementById(i),Vn=se("app"),yn=se("buehne"),Bt=se("gruss"),Tr=se("anpassen"),hc=se("schilder");document.documentElement.lang="de";var Cr=i=>Math.max(0,Math.min(1,i)),_n=Rt.lerp,fu=i=>i*i*(3-2*i),Ep=i=>1-Math.pow(1-i,3),be=JSON.parse(JSON.stringify(It));be.logoImage=null;var Kn="",un=null,uc=null,Po="standard",fc=()=>{},Zy=i=>String(i||"").replace(/[<>{}[\]\\/|^`"=?#]/g,"").replace(/\s+/g," ").trim().slice(0,40);function Uo(i){if(!i)return null;let e=typeof i=="object"?i:{};return{preis:((n,r)=>String(n||"").replace(/[<>{}\\`]/g,"").replace(/\s+/g," ").trim().slice(0,r))(e.preis,110),bis:typeof e.bis=="string"&&/^\d{4}-\d{2}-\d{2}$/.test(e.bis)?e.bis:"",bedingungen:typeof e.bedingungen=="string"&&/^https:\/\/[^\s"'<>]+$/i.test(e.bedingungen)?e.bedingungen:"",beispiel:e.art==="beispiel"||e.beispiel===!0}}It.bestenliste=Uo(It.bestenliste);function Jy(){let i=new URLSearchParams(location.search),e=Zy(i.get("marke"));if(!e)return;Kn=e,It.firma=e,It.unterschrift="Ihr Team von "+e,It.logo="",It.team=[{name:"Chef",rolle:""},{name:"Vertrieb",rolle:""},{name:"Service",rolle:""}],It.bestenliste=i.get("liste")==="0"?null:Uo({preis:i.get("preis"),art:"beispiel"});let t=/^#?([0-9a-f]{6})$/i.exec(i.get("farbe")||"");if(t&&(It.farbe="#"+t[1].toLowerCase()),i.get("logo")==="lokal")try{let r=JSON.parse(localStorage.getItem("schneeball-vorschau-logo")||"null");r&&typeof r.bild=="string"&&r.bild.length<2e6&&/^data:image\/(png|jpeg|webp|svg\+xml)[;,]/.test(r.bild)&&(It.logo=r.bild)}catch{}let n=e.toLowerCase().replace(/[^a-z0-9äöüß]+/g,"-").slice(0,30);mc+="-v-"+n,Rr+="-v-"+n,Po="v-"+n}async function $y(){try{let i=await fetch(wo+"angebot.json",{cache:"no-cache"});if(!i.ok)return;let e=await i.json(),t=r=>typeof r!="string"?"":/^https:\/\/[^\s"'<>]+$/i.test(r)?r:/^[a-z0-9][\w\-./]*$/i.test(r)&&!r.includes("..")?wo+r:"";e&&(un={seite:t(e.seite),impressum:t(e.impressum),datenschutz:t(e.datenschutz)});let n=e&&e.bestenliste;if(n&&typeof n.url=="string"&&typeof n.schluessel=="string"&&/^[\w.-]{20,400}$/.test(n.schluessel)){let r=/^https:\/\/[a-z0-9.-]+$/i.test(n.url)?n.url:/^\/[\w/-]*$/.test(n.url)?location.origin+n.url.replace(/\/$/,""):"";r&&(uc={url:r,key:n.schluessel})}}catch{}}async function Ky(){let i=new URLSearchParams(location.search),e=i.get("firma")||"";if(!e){for(let[t,n]of i)if(n===""&&!["standbild","neu","gruss"].includes(t)){e=t;break}}e=e.toLowerCase().replace(/[^a-z0-9-]/g,"")||"standard";try{let t=await fetch(wo+"firmen/"+e+".json",{cache:"no-cache"});if(!t.ok&&e!=="standard"&&(e="standard",t=await fetch(wo+"firmen/standard.json",{cache:"no-cache"})),!t.ok)return;let n=await t.json();for(let r of["firma","titel","text","unterschrift","empfaenger","anlass"])typeof n[r]=="string"&&(It[r]=n[r]);typeof n.farbe=="string"&&/^#[0-9a-f]{6}$/i.test(n.farbe)&&(It.farbe=n.farbe),Array.isArray(n.team)&&n.team.slice(0,3).forEach((r,s)=>{!r||typeof r!="object"||(It.team[s]={name:String(r.name||"").slice(0,18),rolle:String(r.rolle||"").slice(0,18)},r.bart===!1&&(It.team[s].bart=!1))}),Array.isArray(n.team)&&n.team.slice(0,3).forEach((r,s)=>{if(!r||!Array.isArray(r.sprueche))return;let o=r.sprueche.filter(a=>typeof a=="string"&&a.trim()).slice(0,4).map(a=>a.trim().slice(0,44));o.length&&(It.team[s].sprueche=o)}),n.werbung===!1&&(It.werbung=!1),n.tempo==="ruhig"&&(jn=!0),It.bestenliste=Uo(n.bestenliste),Po=typeof n.liste=="string"&&/^[a-z0-9-]{1,40}$/.test(n.liste)?n.liste:e,It.logo=typeof n.logo=="string"&&/^[\w.-]+\.(svg|png|jpe?g|webp)$/i.test(n.logo)?wo+"firmen/"+n.logo:"",e!=="standard"&&(mc+="-"+e,Rr+="-"+e)}catch{}}function Qy(){if(Object.assign(be,JSON.parse(JSON.stringify(It)),{logoImage:null}),Do)try{let e=JSON.parse(localStorage.getItem(mc)||"null");if(e){for(let t of["firma","farbe","empfaenger","titel","text","unterschrift"])typeof e[t]=="string"&&(be[t]=e[t]);Array.isArray(e.team)&&e.team.slice(0,3).forEach((t,n)=>Object.assign(be.team[n],t)),"bestenliste"in e&&(be.bestenliste=Uo(e.bestenliste))}}catch{}let i=Bp();i&&(be.empfaenger=i)}function Bp(){let i=n=>{if(!n)return"";let r=n;try{r=decodeURIComponent(n)}catch{}return r=r.replace(/--/g,"\0").replace(/[-_+]+/g," ").replace(/\u0000/g,"-"),r=r.replace(/[<>{}[\]\\/|^`"=&?#]/g,"").replace(/\s+/g," ").trim().slice(0,40),r&&r===r.toLowerCase()&&(r=r.replace(/(^|[\s-])\S/g,s=>s.toUpperCase())),r},e=i(location.hash.replace(/^#/,""));if(e)return e;let t=new URLSearchParams(location.search);return i(t.get("name")||t.get("fuer")||"")}window.addEventListener("hashchange",()=>{let i=Bp();!i||i===be.empfaenger||(be.empfaenger=i,mi(),ps({recipient:!0}),Eu())});function So(){if(Do)try{let{firma:i,farbe:e,empfaenger:t,titel:n,text:r,unterschrift:s,team:o,bestenliste:a}=be;localStorage.setItem(mc,JSON.stringify({firma:i,farbe:e,empfaenger:t,titel:n,text:r,unterschrift:s,team:o,bestenliste:a}))}catch{}}var rt=null,St=null,gt=[],No=[],su=[],Qn=null,wt=null,ou=null,ds=null,Bi=null,st={runde:1,rekord:0},In=null,du=!1,Fi={colour:new Ue("#ffffff"),ball:null},Ye=Xd(),Io=tp(se("klatsch")),Op=[[-.215,-.165],[.225,-.15],[-.2,.175],[.215,.19]],jy=[[-.14,-.25],[.15,-.24],[-.14,.23],[.15,.25]],wr=Op.map(([i,e])=>new D(i,0,e)),ki=()=>rt.size.width/rt.size.height<.8;function e1(){let i=ki()?jy:Op;wr.forEach((e,t)=>{e.set(i[t][0],0,i[t][1]),No[t].mesh.position.copy(e)});for(let e of gt.slice(1)){let t=e.model.root.position.z>=0?1:0;e.model.root.position.copy(e.places[t])}}var t1=()=>new D(.005,0,ki()?.35:.25),kp=new D(0,.006,0),ac=new D(0,yr+.02,0);function wp(){let i=be.empfaenger.trim().split(/\s+/);return/^[a-z\xE4\xF6\xFC\xDF]/.test(i[0]||"")?"":/^(herr|frau|dr\.?|prof\.?|familie)$/i.test(i[0])?i.join(" "):i[0]||""}function n1(){let i=new Ue(be.farbe),e={h:0,s:0,l:0};return i.getHSL(e),e.l>.72?i.set("#c9992e"):(e.l<.2&&i.setHSL(e.h,e.s,.2),i)}function pu(){let i=be.farbe.toLowerCase()==="#e9e1d0";return be.logoImage||Ld(i?"#7a1422":be.farbe,be.firma)}function mi(){let i=be.empfaenger.trim();se("gruss-fuer").textContent=i?"F\xFCr "+i:"",se("gruss-titel").textContent=be.titel;let e=se("gruss-text");e.textContent="";let t=String(be.text).replace(/\s*\{name\}/g,i?" "+i:"");for(let r of t.split(/\n\s*\n/)){if(!r.trim())continue;let s=document.createElement("p");s.textContent=r.trim(),e.appendChild(s)}se("gruss-unterschrift").textContent=be.unterschrift,mu(),se("erwischt-titel").textContent=wp()?"Erwischt, "+wp()+"!":"Erwischt!",se("erwischt-wer").textContent="Das war das Team von "+be.firma+".";let n=pu();se("kopf-logo").src=n instanceof HTMLCanvasElement?n.toDataURL("image/png"):n.src,se("kopf-logo").alt=be.firma,yn.setAttribute("aria-label","Ein Geschenk von "+be.firma+(i?" f\xFCr "+i:"")),Kn?document.title=((window.GRUSS||{}).anlass==="neujahr"?"Neujahrsgru\xDF von ":"Weihnachtsgru\xDF von ")+be.firma+" (Vorschau)":Po!=="standard"&&(document.title=((window.GRUSS||{}).anlass==="neujahr"?"Neujahrsgru\xDF von ":"Weihnachtsgru\xDF von ")+be.firma),se("vorschau-marke").hidden=!Kn,A1(),gt.forEach((r,s)=>{r.name=be.team[s].name||"Team",r.label.firstChild.textContent=r.name,r.label.lastChild.textContent=be.team[s].rolle||"",r.label.lastChild.hidden=!be.team[s].rolle})}function mu(){let i=fs(st.runde,jn),e=be.empfaenger.trim(),t=i.number===1;se("start-fuer").textContent=t?e?"F\xFCr "+e:"":"Runde "+i.number+(st.rekord?" \xB7 Rekord "+st.rekord:""),se("start-titel").textContent=i.title,se("start-text").textContent=dp(i,be.firma),Lo()}function zp(){if(Fi.colour.copy(n1()),Vn.style.setProperty("--brand","#"+Fi.colour.getHexString()),!!St){for(let i of gt)i.model.wool.color.set(be.farbe),i.model.paintColour.copy(Fi.colour);for(let i of[Fi.ball,ds.paint])i.color.copy(Fi.colour),i.emissive.copy(Fi.colour)}}var Tp=0;function ps(i){St&&(i.colour&&(St.setColour(be.farbe),rt.bokeh.setBrand(be.farbe),zp()),i.recipient&&St.setRecipient(be.empfaenger),i.logo&&(clearTimeout(Tp),Tp=setTimeout(()=>St.setLogo(pu()),i.now?0:260)))}function au(i){return new Promise(e=>{if(!i)return e(null);let t=new Image;t.onload=()=>e(t),t.onerror=()=>e(null),t.src=i})}function i1(i){let t=ln(256,256),n=t.getContext("2d"),r=Math.min(i.naturalWidth,i.naturalHeight);n.drawImage(i,(i.naturalWidth-r)/2,(i.naturalHeight-r)/2,r,r,0,0,256,256),n.globalCompositeOperation="destination-in",n.translate(256/2,256/2),n.scale(.84,1);let s=n.createRadialGradient(0,0,256*.36,0,0,256*.49);s.addColorStop(0,"rgba(0,0,0,1)"),s.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=s,n.fillRect(-256,-256,256*2,256*2);let o=new kn(t);return o.colorSpace=Ot,o}function gu(i,e){[...i.children].forEach((t,n)=>t.classList.toggle("an",n<e))}var Ap={farbe:-1,stern:-1},nc={count:0,left:-1},Ar={weight:0,until:0},Fo={score(i){se("treffer").textContent=String(i)},time(i){se("zeit-balken").style.transform="scaleX("+i.toFixed(3)+")"},stars(i){gu(se("anzeige-sterne"),i)},power(i,e){let t=Math.round(e*50);if(Ap[i]===t)return;Ap[i]=t;let n=se("kraft-"+i);n.hidden=t<=0,n.querySelector("b").style.transform="scaleX("+(t/50).toFixed(2)+")",i==="stern"&&se("anzeige").classList.toggle("doppelt",t>0)},float(i,e,t,n){let r=document.createElement("div");r.className="schwebe "+n,r.textContent=i,r.style.left=Math.max(80,Math.min(rt.size.width-80,e))+"px",r.style.top=Math.max(70,t)+"px",hc.appendChild(r),setTimeout(()=>r.remove(),n==="blase"?3e3:1400)},call(i,e=2,t=""){if(e<Ar.weight&&nn<Ar.until)return!1;let n=se("ansage");return n.firstElementChild.textContent=i,n.lastElementChild.textContent=t,n.lastElementChild.hidden=!t,n.className="ansage"+(e<=1?" klein":""),n.hidden=!1,n.offsetWidth,n.classList.add("an"),Ar.weight=e,Ar.until=nn+1.5,!0},shake(i){Co||jn||(Vn.classList.remove("wackeln","beben"),Vn.offsetWidth,Vn.classList.add(i?"beben":"wackeln"))},streak(i,e,t){let n=se("serie");i!==nc.count&&(nc.count=i,n.hidden=i<2,n.dataset.hitze=String(e),n.firstElementChild.textContent="\xD7"+i,n.children[1].textContent=qy[e],i>=2&&!Co&&(n.classList.remove("pump"),n.offsetWidth,n.classList.add("pump")));let r=Math.round(t*30);r!==nc.left&&(nc.left=r,n.lastElementChild.firstElementChild.style.transform="scaleX("+(r/30).toFixed(3)+")")},rush(i){se("anzeige").classList.toggle("endspurt",i)}},nt="verpackt",rn=0,nn=0,lu=-1,lc=0,ms=new Set,Pr=[],To=[],zi=[],Qe=(i,e,t)=>{rn<e||ms.has(i)||(ms.add(i),t())};function vi(i){nt=i,rn=0,Vn.dataset.phase=i,se("einstieg").hidden=i!=="verpackt",se("startkarte").hidden=i!=="karte",i==="karte"&&gs()&&!Mn&&pc(),se("anzeige").hidden=i!=="schlacht",se("vorstellung").hidden=i!=="vorstellung",Eu()}function vu(i){St.materials.ribbon.alphaTest=i*1.02;for(let e of St.ribbonParts)e.visible=i<.999}function cu(){let i=su.find(e=>!e.visible);return i&&(i.visible=!0,i.scale.setScalar(1),i.material=ou),i}function r1(){lu=nn,Ye.bang(),Qn.emit(ac,150,1,.9),Fo.shake(),wr.forEach((e,t)=>{let n=cu();n&&Pr.push({mesh:n,from:ac.clone(),to:e.clone().setY(.03),age:-t*.06,span:.5,pile:t})});let i=cu();i&&Pr.push({mesh:i,from:ac.clone(),age:0,span:.5,atViewer:!0})}function s1(i){for(let e=Pr.length-1;e>=0;e--){let t=Pr[e];t.age+=i;let n=Cr(t.age/t.span);if(t.atViewer?t.mesh.position.lerpVectors(t.from,rt.camera.position,n*n*.92):(t.mesh.position.lerpVectors(t.from,t.to,n),t.mesh.position.y+=Math.sin(Math.PI*n)*(t.height||.16)),!(n<1))if(t.mesh.visible=!1,Pr.splice(e,1),t.onLand)t.onLand();else if(t.atViewer){let{width:r,height:s}=rt.size;Io.add(r/2,s*.44,Math.min(r,s)*.34,1.65),Ye.caught(),Fo.shake(),se("erwischt").hidden=!1,lc=nn+1.5}else No[t.pile].goal=1,Qn.emit(t.to,14,.35),Ye.puff()}}function o1(i){let e=gt[0],t=i<yp?Math.sin(Math.PI*i/yp):0;St.group.rotation.z=Math.sin(i*41)*.04*t,St.group.position.y=Math.abs(Math.sin(i*20.5))*.007*t,Qe("klopf1",.05,Ye.knock),Qe("klopf2",.3,Ye.knock),Qe("klopf3",.55,Ye.knock),Qe("kichern",.6,Ye.giggle);let n=0,r=i>=ec&&i<eu;if(r){let o=(i-ec)/(eu-ec);n=.27*Math.sin(Math.min(1,o*2.4)*Math.PI*.5)*(o>.86?(1-o)/.14:1)}if(i>=Oi){let o=Math.min(1,(i-Oi)/.38)-1;n=1.9*(1+2.6*o*o*o+1.6*o*o)}St.lid.rotation.x=-n;let s=st.runde===1;if(i<(s?Mp:tc[2])&&(e.actor.goal=r?.8:0,e.model.hat.visible=!1),St.glow.intensity=r?.012:0,Qe("kichern2",ec+.12,Ye.giggle),Qe("zu",eu,Ye.knock),Qe("knall",Oi,r1),vu(Cr((i-Oi)/.28)),s){Qe("vorstellung",Mp,()=>vi("vorstellung"));return}Qe("pop1",tc[0],()=>{gt[1].actor.goal=1,Ye.pop(),Ye.music("fight")}),Qe("pop2",tc[1],()=>{gt[2].actor.goal=1,Ye.pop()}),Qe("pop3",tc[2],()=>{e.model.hat.visible=!0,e.actor.goal=1,Ye.pop(),Ye.giggle()}),Qe("karte",Gy,()=>vi("karte"))}function Hp(i,e,t){let n=se("vorstellung");se("vor-rolle").textContent=i,se("vor-name").textContent=e,se("vor-art").textContent=t,n.classList.remove("neu"),n.offsetWidth,n.classList.add("neu")}function tu(i){let{name:e,rolle:t}=be.team[i];Hp(t||"Das Team von "+be.firma,e||"Team",Vy[i]);for(let n of zi.splice(0))n.note.remove()}function br(i,e,t=2.2){let n=document.createElement("div");n.className="schwebe blase fest",n.textContent=e,n.style.visibility="hidden",hc.appendChild(n),zi.push({member:i,note:n,until:nn+t,spot:null})}var ic=i=>wt.headOf(i).add(new D(0,.05*i.model.root.scale.y,0));function Rp(i,e,t,n,r){let s=cu();s&&Pr.push({mesh:s,from:i,to:e,age:0,span:t,height:n,onLand:r}),Ye.swoosh()}function Cp(i,e,t){To.push({member:i,from:i.model.root.position.clone(),to:e.clone(),age:0,span:t}),Ye.pop()}function a1(i){for(let e=To.length-1;e>=0;e--){let t=To[e],{model:n,actor:r}=t.member;t.age+=i;let s=Cr(t.age/t.span);n.root.position.lerpVectors(t.from,t.to,fu(s)),n.root.position.x+=Math.sign(t.from.x)*Math.sin(Math.PI*s)*.07,r.lift=Math.abs(Math.sin(Math.PI*2*s))*.075,!(s<1)&&(r.lift=0,r.speed=-3.5,Qn.emit(t.to,12,.3),Ye.puff(),To.splice(e,1))}}function l1(i){let[e,t,n]=gt;Qe("v-chef",0,()=>{e.model.hat.visible=!0,e.actor.goal=1,e.actor.sizeGoal=1.12,Ye.pop(),Ye.giggle(),Ye.music("fight"),tu(0)}),Qe("v-chef-sagt",.55,()=>br(e,"Hier bestimme ich!",1.7)),Qe("v-chef-hut",1.15,()=>{e.actor.tipAge=0,e.actor.cheerGoal=1}),Qe("v-chef-ruhig",2,()=>{e.actor.cheerGoal=0}),Qe("v-lang",qt.tall,()=>{t.model.root.position.copy(t.places[1]),t.actor.goal=1,t.actor.cheerGoal=1,Ye.pop(),tu(1)}),Qe("v-lang-sagt",qt.tall+.45,()=>br(t,"Und ich treffe immer!",1.25)),Qe("v-lang-holt-aus",qt.tall+1.25,()=>{t.actor.cheerGoal=0,t.actor.windGoal=1}),Qe("v-lang-wirft",qt.tall+1.75,()=>{t.actor.windGoal=0,Rp(wt.handOf(t),ic(e),.42,.08,()=>{e.actor.hit(2),e.actor.sizeGoal=1,e.actor.leanGoal=.22,Qn.emit(ic(e),32,.55),Ye.hit(1,"chef"),Fo.shake(!0),br(e,"Nicht auf den Zylinder!",1.5),t.actor.cheerGoal=1})}),Qe("v-lang-freut",qt.tall+2.3,()=>br(t,"Volltreffer!",.9)),Qe("v-rund",qt.round,()=>{t.actor.cheerGoal=0,n.model.root.position.copy(n.places[1]),n.actor.hatDropGoal=1,n.actor.hatDrop=1,n.actor.goal=1,Ye.pop(),tu(2)});let r=i-qt.round;n.actor.look=r>.3&&r<1.7?Math.sin((r-.3)*4.5)*.8:0,Qe("v-rund-sagt",qt.round+.4,()=>br(n,"Wer hat das Licht ausgemacht?",1.45)),Qe("v-rund-sieht",qt.round+1.75,()=>{n.actor.hatDropGoal=0,n.actor.cheerGoal=1,Ye.pop()}),Qe("v-rund-holt-aus",qt.round+2.1,()=>{n.actor.cheerGoal=0,n.actor.windGoal=1}),Qe("v-rund-wirft",qt.round+2.45,()=>{n.actor.windGoal=0,Rp(wt.handOf(n),ic(n),.62,.3,()=>{n.actor.hit(1),n.actor.dizzy=1.9,Qn.emit(ic(n),26,.5),Ye.hit(1,"rund"),br(n,"Aua!",.8)})}),Qe("v-alle",qt.all,()=>{Hp("","Das Team von "+be.firma,"Gleich geht es los."),Ye.giggle(),e.actor.cheerGoal=1,Cp(t,t.places[0],.6)}),Qe("v-rund-los",qt.all+.4,()=>Cp(n,n.places[0],.65)),Qe("v-karte",qt.card,_u)}function _u(){if(nt==="vorstellung"){To.length=0;for(let i of Pr.splice(0))i.mesh.visible=!1;for(let i of zi.splice(0))i.note.remove();gt[0].model.hat.visible=!0;for(let i of gt)i.model.root.position.copy(i.places[0]),Object.assign(i.actor,{goal:1,cheerGoal:0,windGoal:0,sizeGoal:1,hatDropGoal:0,look:0,lift:0,leanGoal:0,dizzy:0});ms.has("v-chef")||Ye.music("fight"),vi("karte")}}function Gp(i,e){St.bauble.visible=i>0,St.bauble.position.set(0,_n(.052,yr+.158,i)+Math.sin(nn*1.15)*.005*i,0),St.bauble.scale.setScalar(_n(.5,1,e)),St.bauble.rotation.y=_n(-2.7,cc,i)+Math.sin(nn*.55)*.2*i}function c1(i){let e=gt[0],t=In.first,n=t?2.5:1.3,r=t?5.1:2.1;Qe("frieden",0,()=>{Ye.music(null),Ye.whistle();for(let o of gt)o.actor.goal=1,o.actor.cheerGoal=1;e.model.flag.visible=t}),Qe("ansage",t?.5:.3,()=>{let o=t?((window.GRUSS||{}).anlass==="neujahr"?"Waffenstillstand! Auf ein friedliches neues Jahr.":"Waffenstillstand! Es ist ja Weihnachten."):In.passed?In.record?"Rekord! Respekt.":bp[Math.min(bp.length,In.round)-1]:"Das \xFCben wir noch einmal!";br(e,o,t?2.6:1.9)}),Qe("chef-runter",n,()=>{e.actor.goal=0,e.actor.cheerGoal=0}),Qe("fahne-weg",n+.4,()=>{e.model.flag.visible=!1}),Qe("klang",n+.3,Ye.reveal),Qe("text",r,w1);for(let o=1;o<=In.stars;o++)Qe("stern"+o,r+.25+o*.3,()=>{gu(se("bilanz-sterne"),o),Ye.star(o)});In.record&&Qe("rekord",r+.55+In.stars*.3,Ye.record),Qe("spieluhr",r+(In.record?2.2:1.6),()=>Ye.music("calm"));let s=n+.6;return Gp(Ep(Cr((i-s)/(t?2.1:1.3))),Ep(Cr((i-s)/(t?1.3:.9)))),fu(Cr((i-n-.3)/1.2))}function h1(i){let e=1-fu(Cr(i/.45));return Gp(e,e),Qe("runde",.15,()=>{let t=fs(st.runde,jn);Ye.ready(),Fo.call("Runde "+t.number,2,t.neu?"Neu: "+Sr[t.neu].name:"Rekord: "+st.rekord)}),Qe("los",1.25,()=>{Ye.go(),Mu()}),e}function u1(i){let e=.92+.08*Math.sin(nn*1.4);St.materials.lining.emissiveIntensity=i*.42*e,St.materials.lidLining.emissiveIntensity=i*.1*e,nt!=="knall"&&(St.glow.intensity=i*.03*e)}var Ke={azimuth:0,azimuthGoal:0,tilt:0,tiltGoal:0,touched:0,shiftX:0,shiftY:0,roomV:1,roomH:1,width:.41,height:.37,lookY:.088,polar:1.14,base:cc,sway:.1,lookX:0,lookZ:0},bo=new D;function f1(){let i=ki()?{width:.325,height:.37,lookY:.07,polar:1.2,base:.2,sway:.06}:{width:.41,height:.37,lookY:.088,polar:1.14,base:cc,sway:.1},e=ki()?{width:.53,height:.7,lookY:.1,polar:.9,base:.1,sway:.02}:{width:.84,height:.66,lookY:.12,polar:.98,base:.16,sway:.03};if(nt==="verpackt")return i;if(nt==="knall")return rn<Oi+.45?i:e;if(nt==="vorstellung"){let t=(n,r)=>ki()?{width:.33,height:.46,lookY:r,polar:1.02,base:.1,sway:.02,x:n.x,z:n.z}:{width:.6,height:.5,lookY:r+.02,polar:1.08,base:.14,sway:.03,x:n.x,z:n.z};return rn<qt.tall?t(kp,.14):rn<qt.tall+1.2?t(gt[1].places[1],.12):rn>=qt.round&&rn<qt.all?t(gt[2].places[1],.1):e}return nt==="frieden"&&rn>(In.first?2.6:1.4)?ki()?{width:.53,height:.62,lookY:.17,polar:1.05,base:.14,sway:.05}:{width:.82,height:.6,lookY:.19,polar:1.16,base:cc,sway:.06}:e}var Ao=se("kamera"),We={on:!1,stream:null,sensed:!1,anchored:!1,following:!1,yaw:0,pitch:.5,reach:1,device:new Vt,away:new Vt,eye:new D},d1=new D(0,0,1),p1=new Vt(-Math.sqrt(.5),0,0,Math.sqrt(.5)),Pp=new Kt,m1=new Vt,Hi=new D,Ip=new Vt,Vp=new Kt,rc=new D,g1=new Vt,v1=1.3,_1=1;function hu(i){let e=se("hinweis");e.textContent=i,e.hidden=!1,clearTimeout(hu.timer),hu.timer=setTimeout(()=>{e.hidden=!0},8e3)}function Wp(){let e=nt==="verpackt"||nt==="knall"&&rn<Oi+.45?.36:ki()?.58:.9,t=rt.size.width/rt.size.height;return Math.max(.5,e/(2*Math.tan(Rt.degToRad(rt.cameraView/2))*t))}function xu(i){if(i.alpha===null||i.beta===null||i.gamma===null)return;let e=Rt.degToRad,t=window.screen.orientation&&typeof window.screen.orientation.angle=="number"?window.screen.orientation.angle:window.orientation||0;Pp.set(e(i.beta),e(i.alpha),-e(i.gamma),"YXZ"),We.device.setFromEuler(Pp).multiply(p1).multiply(m1.setFromAxisAngle(d1,-e(t))),We.sensed=!0}function Lp(){return Ip.setFromEuler(Vp.set(-We.pitch,-We.yaw,0,"YXZ")),We.away.copy(Ip).invert().multiply(We.device),Hi.set(0,0,-1).applyQuaternion(We.away),[Math.atan2(Hi.x,-Hi.z),Math.asin(Rt.clamp(-Hi.y,-1,1))]}function x1(){rc.set(0,0,-1).applyQuaternion(g1.copy(We.away).invert());let i=Math.tan(Rt.degToRad(rt.cameraView/2)),e=i*rt.size.width/rt.size.height,t=Math.max(.05,-rc.z);return[rc.x/t/e,rc.y/t/i]}function y1(i){We.anchored||(Hi.set(0,0,-1).applyQuaternion(We.device),We.yaw=Math.atan2(Hi.x,-Hi.z),We.pitch=Rt.clamp(Math.asin(Rt.clamp(-Hi.y,-1,1)),-.6,1.25),We.anchored=!0);let[e,t]=Lp(),[n,r]=x1();if((Math.abs(n)>v1||Math.abs(r)>_1)&&(We.following=!0),!We.following)return;let s=1-Math.exp(-i*6);We.yaw+=e*s/Math.max(.35,Math.cos(We.pitch)),We.pitch=Rt.clamp(We.pitch+t*s,-.6,1.25),[e,t]=Lp(),Math.abs(e)<.012&&Math.abs(t)<.012&&(We.following=!1)}function M1(){if(We.stream)for(let i of We.stream.getTracks())i.stop();We.stream=null,We.on=!1,Ao.srcObject=null,Ao.hidden=!0,window.removeEventListener("deviceorientation",xu),rt.setThroughCamera(!1),Vn.classList.remove("kamera"),bu()}async function yu(){if(We.on)return!0;let i=typeof DeviceOrientationEvent!="undefined";try{i&&typeof DeviceOrientationEvent.requestPermission=="function"&&(i=await DeviceOrientationEvent.requestPermission()==="granted")}catch{i=!1}try{if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw new Error("no camera");We.stream=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:{ideal:"environment"},width:{ideal:1280},height:{ideal:720}}})}catch{return hu("Die Kamera ist hier nicht freigegeben. Es geht ohne sie weiter."),!1}return Ao.srcObject=We.stream,Ao.hidden=!1,Ao.play().catch(()=>{}),We.on=!0,We.sensed=!1,We.anchored=!1,We.following=!1,We.pitch=.5,We.reach=Wp(),rt.setThroughCamera(!0),Vn.classList.add("kamera"),bu(),i&&window.addEventListener("deviceorientation",xu),!0}function S1(i,e){let{camera:t}=rt;We.sensed&&y1(e);let n=Rt.clamp(We.pitch,.3,1.15),r=nt==="knall"&&rn>Oi+.45?Math.min(1,i*4):i;We.reach=_n(We.reach,Wp(),r),We.eye.set(0,.1+We.reach*Math.sin(n),We.reach*Math.cos(n)),t.position.copy(We.eye),We.sensed?t.quaternion.setFromEuler(Vp.set(-n,0,0,"YXZ")).multiply(We.away):t.lookAt(0,.1,0),t.clearViewOffset(),t.updateMatrixWorld()}function b1(i,e){if(We.on){S1(i,e);return}let{camera:t,size:n,fieldOfView:r}=rt,s=n.width/n.height,o=Bt.hidden?Tr&&!Tr.hidden?Tr:null:Bt,a=o||(nt==="vorstellung"?se("vorstellung"):null),l={x:0,y:0,v:1,h:1};if(o&&n.width>=900)l={x:.22,y:0,v:1,h:.5};else if(a&&n.width>=900)l={x:0,y:.06,v:.74,h:1};else if(a){let u=122/n.height,p=Math.max(u+.2,1-(a.getBoundingClientRect().height-60)/n.height);l={x:0,y:.52-(u+p)/2,v:(p-u)*.86,h:1}}else(nt==="schlacht"||nt==="anlauf")&&ki()&&(l={x:0,y:-.06,v:1,h:1});let c=f1(),h=nt==="knall"&&rn>Oi+.45?Math.min(1,i*4):nt==="vorstellung"?Math.min(1,i*1.9):i;for(let u of["width","height","lookY","polar","base","sway"])Ke[u]=_n(Ke[u],c[u],h);Ke.lookX=_n(Ke.lookX,c.x||0,h),Ke.lookZ=_n(Ke.lookZ,c.z||0,h),Ke.shiftX=_n(Ke.shiftX,l.x,i),Ke.shiftY=_n(Ke.shiftY,l.y,i),Ke.roomV=_n(Ke.roomV,l.v,i),Ke.roomH=_n(Ke.roomH,l.h,i),Ke.azimuth=_n(Ke.azimuth,Ke.azimuthGoal,Math.min(1,i*1.6)),Ke.tilt=_n(Ke.tilt,Ke.tiltGoal,Math.min(1,i*1.6));let f=Math.tan(Rt.degToRad(r/2)),d=Math.max(Ke.height/(2*f*Ke.roomV),Ke.width/(2*f*s*Ke.roomH)),m=Co?0:Math.sin(nn*.27)*Ke.sway*(1-Ke.touched),g=Ke.base+Ke.azimuth+m,M=Ke.polar+Ke.tilt;bo.set(Ke.lookX,Ke.lookY,Ke.lookZ),t.position.set(bo.x+d*Math.sin(M)*Math.sin(g),bo.y+d*Math.cos(M),bo.z+d*Math.sin(M)*Math.cos(g)),t.lookAt(bo),t.setViewOffset(n.width,n.height,Ke.shiftX*n.width,Ke.shiftY*n.height,n.width,n.height),t.updateMatrixWorld()}function Eo(i,e){nn+=i,rn+=i;let t=0;nt==="verpackt"?(vu(0),St.lid.rotation.x=0,St.group.rotation.z=0,St.group.position.y=0):nt==="knall"?o1(rn):nt==="vorstellung"?l1(rn):nt==="frieden"?t=c1(rn):nt==="anlauf"&&(t=h1(rn)),t=Math.max(t,wt.warmth()*.4),u1(t),b1(e,i),wt.update(i),s1(i),a1(i);for(let n=zi.length-1;n>=0;n--)nn<zi[n].until||(zi[n].note.remove(),zi.splice(n,1));for(let n of gt)n.actor.update(i,nn);for(let n of No){n.speed+=((n.goal-n.size)*210-n.speed*15)*i,n.size+=n.speed*i;let r=Math.max(.001,n.size);n.mesh.scale.set(r,r*.52,r)}Qn.update(i),Io.draw(i),lc&&nn>=lc&&(se("erwischt").hidden=!0,lc=0),Ar.until&&nn>=Ar.until&&(se("ansage").hidden=!0,Ar.until=0),rt.update(nn,lu<0?-1:nn-lu,t)}function uu(){rt.render();let i=nt==="karte"||nt==="schlacht"||nt==="frieden"&&Bt.hidden;for(let n of gt){let r=i&&n.actor.up>.6&&n.actor.goal>.5;if(n.label.hidden=!r,!r)continue;let{root:s,figure:o,labelHeight:a}=n.model,l=s.position.clone();l.y+=(o.position.y+a)*s.scale.y;let c=wt.toScreen(l);n.label.classList.toggle("frech",n.cocky>0),n.cocky>0&&(n.label.dataset.bonus="Revanche +"+n.cocky*30);let h=nt==="schlacht"?Math.max(c.y,216):c.y;n.label.style.transform="translate("+c.x.toFixed(1)+"px,"+h.toFixed(1)+"px) translate(-50%,-100%)"}for(let n of zi){let{member:r,note:s}=n;if(!n.spot||r.actor.goal>.5){let{root:o,figure:a,labelHeight:l}=r.model,c=o.position.clone();c.y+=(a.position.y+l-.012)*o.scale.y,n.spot=wt.toScreen(c)}s.style.left=Math.max(120,Math.min(rt.size.width-120,n.spot.x)).toFixed(1)+"px",s.style.top=Math.max(158,n.spot.y).toFixed(1)+"px",s.style.visibility=""}let e=nt==="schlacht"?wt.toy():null,t=nt==="schlacht"&&!e?wt.hint():null;if(Bi.hidden=!(e?e.landed:t),e||t){let n=e||t;Bi.style.transform="translate("+n.x.toFixed(1)+"px,"+n.y.toFixed(1)+"px)",Bi.lastChild.textContent=e?Sr[e.kind].tag:t.text}}var Dp=0,sc=0,nu=0,oc=0;function Xp(i){let e=(i-Dp)/1e3||.016,t=Math.min(.1,e);Dp=i,Eo(t,1-Math.exp(-t*3.2)),uu(),!document.hidden&&e<.5&&(sc++,nu+=e,sc===75&&(oc=nu/sc>.03?oc+1:0,oc>=2&&rt.quality()>0&&(rt.setQuality(rt.quality()-1),oc=0),sc=0,nu=0)),requestAnimationFrame(Xp)}function Bo(){if(!(nt!=="verpackt"||!St)){if(fc("ausgepackt"),Ye.unlock(),ms.clear(),Co){vu(1),St.lid.rotation.x=-1.9;for(let i of No)i.goal=1;for(let i of gt)i.actor.goal=1;Ye.music("fight"),vi("karte");return}vi("knall")}}function Mu(){nt!=="karte"&&nt!=="anlauf"||(Ye.unlock(),vi("schlacht"),wt.start({...fs(st.runde,jn),record:st.rekord,lesson:st.runde===1&&!du},E1))}function E1(i){let e=fs(st.runde,jn),t=i.stars>0,n=i.score>st.rekord,r=fs(st.runde+1,jn);In={...i,round:e.number,passed:t,record:n,first:!du,unlocked:t?r.neu:"",missing:i.stars<3?e.stars[i.stars]-i.score:0},n&&(st.rekord=i.score),t&&(st.runde+=1),Ql(Rr,st),fc("gespielt"),ms.clear(),vi("frieden")}function w1(){let{score:i,stars:e,passed:t,record:n,first:r,unlocked:s,missing:o}=In;du=!0,Bt.classList.toggle("kurz",!r),Bt.classList.remove("weit"),se("bilanz").hidden=!1,se("aktionen").hidden=!1,se("botschaft").hidden=!r,se("lesen").hidden=r,se("lesen").textContent="Gru\xDF lesen",gu(se("bilanz-sterne"),0),se("bilanz-sterne").setAttribute("aria-label",e+" von 3 Sternen"),se("bilanz-punkte").textContent=String(i),se("bilanz-rang").textContent=pp[e];let a=se("bilanz-hinweis");a.textContent="";let l=document.createElement("b");l.textContent=n?"Neuer Rekord!":"Rekord: "+st.rekord+".";let c=document.createElement("span");c.textContent=e===3?" Drei Sterne!":" Noch "+o+" Punkte bis zum "+["ersten","zweiten","dritten"][e]+" Stern.",a.append(l,c);let h=se("bilanz-neu");h.hidden=t&&!s,s?(h.firstChild.textContent="Freigeschaltet: "+Sr[s].name,h.lastChild.textContent=Sr[s].hint):t||(h.firstChild.textContent="Noch "+o+" Punkte bis zum ersten Stern",h.lastChild.textContent="Mit einem Stern geht es in die n\xE4chste Runde."),se("nochmal").textContent=t?"Runde "+st.runde+" spielen":"Nochmal versuchen",T1(),pc(),Bt.hidden=!1,Bt.scrollTop=0,Eu()}function T1(){let i=se("werbung"),e=se("werbung-link"),t=un?un.seite:"",n=Kn||t&&be.werbung!==!1;i.hidden=!n,n&&(i.firstElementChild.textContent=Kn?"Das ist eine Vorschau f\xFCr "+Kn+". Mit Ihrem Logo, Ihrem Team und Ihrem Text wird daraus Ihr Gru\xDF an Ihre Kunden."+(t?"":" Antworten Sie einfach auf die Nachricht, mit der dieser Link kam."):"",e.hidden=!t,t&&(e.href=t,e.textContent=Kn?"Jetzt bestellen":"Auch so einen Gru\xDF verschicken?"))}function A1(){let i=se("rechtliches"),[e,t]=i.querySelectorAll("a");i.hidden=!(un&&(un.impressum||un.datenschutz)),!i.hidden&&(e.hidden=!un.impressum,t.hidden=!un.datenschutz,un.impressum&&(e.href=un.impressum),un.datenschutz&&(t.href=un.datenschutz))}var R1="Wer am 6. Januar oben steht, bestimmt, wohin wir 500 \u20AC spenden.",iu=5,Er=null,Mn=null,gi=0,Ro=i=>Number(i).toLocaleString("de-DE");function C1(i,e=0){let[t,n,r]=i.split("-").map(Number);return new Date(t,n-1,r+e).toLocaleDateString("de-DE",{day:"numeric",month:"long",year:"numeric"})}function gs(){let i=be.bestenliste;if(!i)return Er=null,Mn=null,null;let e=Kn||Do||i.beispiel||!uc?"beispiel":"echt";return(!Er||Er.kind!==e||Er.key!==Po)&&(Er=_p({kind:e,key:Po,backend:uc}),Mn=null),Er}var dc=()=>be.bestenliste.preis||(Er.kind==="beispiel"?R1:""),qp=()=>be.bestenliste.preis?"Der Preis":"Der Preis, zum Beispiel";function Ir(i=""){let e=gs();if(se("liste").hidden=!e,se("zur-liste").hidden=!e,Bt.classList.toggle("mit-liste",!!e),!e)return;let t=e.kind==="beispiel",n=Mn;se("liste-marke").hidden=!t,se("liste-preis").hidden=!dc(),se("liste-preis").firstChild.textContent=qp(),se("liste-preis").lastChild.textContent=dc();let r=se("liste-stand");r.textContent="";let s=(f,d)=>{let m=document.createElement("li");f.me&&(m.className="ich");let g=document.createElement("b");g.textContent=d;let M=document.createElement("span");M.textContent=f.name;let u=document.createElement("i");u.textContent=f.score===null?"":Ro(f.score),m.append(g,M,u),r.appendChild(m)};n&&(n.rows.slice(0,iu).forEach(f=>s(f,f.rank)),n.me&&n.me.rank>iu&&(n.me.rank>iu+1&&s({name:"",score:null},"\u2026"),s({...n.me,me:!0},n.me.rank)));let o=st.rekord,a=i;!a&&!n?a="Die Bestenliste wird geladen.":!a&&n.me?a="Sie stehen mit "+Ro(n.me.score)+" Punkten auf Platz "+n.me.rank+" von "+n.total+".":!a&&!n.open?a="Die Aktion ist beendet.":!a&&o>=5&&n.wouldBe?a="Mit "+Ro(o)+" Punkten w\xE4ren Sie auf Platz "+n.wouldBe+" von "+(n.total+1)+".":!a&&!n.total&&(a="Noch steht hier niemand. Der erste Platz ist frei."),se("liste-lage").textContent=a;let l=se("liste-eintrag");l.hidden=!(n&&n.open&&!n.me&&o>=5);let c=se("liste-name");!l.hidden&&!c.value&&document.activeElement!==c&&(c.value=gp(be.empfaenger)),se("zur-liste").lastElementChild.textContent=n&&n.me?"Sie stehen auf Platz "+n.me.rank+" von "+n.total:l.hidden?"Bestenliste ansehen":n.wouldBe?"Platz "+n.wouldBe+" von "+(n.total+1)+": jetzt eintragen":"Jetzt eintragen";let h=se("liste-hinweis");if(h.textContent="",t)h.append("Beispiel: Die anderen Namen sind erfunden, und Ihr Eintrag bleibt auf diesem Ger\xE4t."+(Kn?" Die Bestenliste geh\xF6rt zum Chef-Paket.":""));else{let f=n&&n.end||be.bestenliste.bis;h.append("Mit \u201EEintragen\u201C erscheinen dieser Name und Ihre beste Punktzahl in der Bestenliste von "+be.firma+". "+(f?"Der Eintrag wird am "+C1(f,30)+" gel\xF6scht":"Der Eintrag wird nach dem Ende der Aktion gel\xF6scht")+", und Sie k\xF6nnen ihn hier jederzeit selbst l\xF6schen. ");for(let[d,m]of[["Datenschutz",un&&un.datenschutz],["Teilnahmebedingungen",be.bestenliste.bedingungen]]){if(!m)continue;let g=document.createElement("a");g.href=m,g.target="_blank",g.rel="noopener",g.textContent=d,h.append(g," ")}}se("liste-meins").hidden=!(n&&n.me)}function Lo(){let i=se("start-liste"),e=gs();if(i.hidden=!e,!e)return;let t=Mn&&Mn.rows[0];i.firstChild.textContent=Mn?t?t.me?"Bestenliste: Vorn liegen Sie mit "+Ro(t.score)+" Punkten.":"Bestenliste: Vorn liegt "+t.name+" mit "+Ro(t.score)+" Punkten.":"Bestenliste: Der erste Platz ist noch frei.":"Bestenliste",i.lastChild.textContent=dc()?qp()+": "+dc():""}async function pc(){let i=gs();if(Ir(),Lo(),!i)return;let e=++gi,t="";try{let n=null;if(i.entered()&&st.rekord>i.best()&&(!Mn||Mn.open))try{n=await i.enter(i.entered(),st.rekord,st.runde)}catch{}if(n||(n=await i.load(st.rekord)),e!==gi)return;Mn=n}catch{if(e!==gi)return;t="Die Bestenliste ist gerade nicht erreichbar."}Ir(t),Lo()}se("liste-eintrag").addEventListener("submit",async i=>{i.preventDefault();let e=gs();if(!e)return;let t=Mo(se("liste-name").value);if(!jl(t)){Ir(jh.name_ungueltig);return}let n=se("liste-knopf");n.disabled=!0;let r=++gi;try{let s=await e.enter(t,st.rekord,st.runde);r===gi&&(Mn=s,Ir(),Lo())}catch(s){r===gi&&Ir(jh[s.message]||"Das hat gerade nicht geklappt. Bitte gleich noch einmal.")}n.disabled=!1});se("liste-loeschen").addEventListener("click",async()=>{let i=gs();if(!i)return;let e=++gi;try{await i.leave();let t=await i.load(st.rekord);e===gi&&(Mn=t,se("liste-name").value="",Ir("Ihr Eintrag ist gel\xF6scht."),Lo())}catch{e===gi&&Ir("Das L\xF6schen hat gerade nicht geklappt. Bitte gleich noch einmal.")}});se("zur-liste").addEventListener("click",()=>{Bt.classList.add("weit");let i=se("liste-eintrag"),e=se("aktionen"),t=Bt.getBoundingClientRect(),n=a=>a-t.top+Bt.scrollTop,r=getComputedStyle(e).position==="sticky"?e.getBoundingClientRect().height:0,s=n(se("liste").getBoundingClientRect().top)-parseFloat(getComputedStyle(Bt).paddingTop),o=i.hidden?0:n(i.getBoundingClientRect().bottom)+14-(Bt.clientHeight-r);Bt.scrollTo({top:Math.max(0,s,o),behavior:Co?"auto":"smooth"}),!i.hidden&&!Su&&se("liste-name").focus({preventScroll:!0})});function Yp(){if(nt==="frieden"){Bt.hidden=!0,gt[0].model.flag.visible=!1;for(let i of gt)i.actor.goal=0,i.actor.cheerGoal=0;ms.clear(),Ye.unlock(),Ye.music("fight"),mu(),vi("anlauf")}}var xn=null;yn.addEventListener("pointerdown",i=>{if(nt==="schlacht"){let e=yn.getBoundingClientRect();wt.tap(i.clientX-e.left,i.clientY-e.top);return}xn={x:i.clientX,y:i.clientY,time:performance.now(),moved:0},yn.setPointerCapture(i.pointerId)});yn.addEventListener("pointermove",i=>{if(!xn)return;let e=i.clientX-xn.x,t=i.clientY-xn.y;xn.moved+=Math.hypot(e,t),xn.x=i.clientX,xn.y=i.clientY,xn.moved>8&&(nt==="verpackt"||nt==="frieden")&&(Ke.touched=1,Ke.azimuthGoal=Math.max(-1.3,Math.min(.9,Ke.azimuthGoal-e*.006)),Ke.tiltGoal=Math.max(-.3,Math.min(.14,Ke.tiltGoal-t*.004)))});yn.addEventListener("pointerup",()=>{xn&&xn.moved<=8&&performance.now()-xn.time<450&&Bo(),xn=null});yn.addEventListener("pointercancel",()=>{xn=null});yn.addEventListener("keydown",i=>{(i.key==="Enter"||i.key===" ")&&(i.preventDefault(),Bo())});se("auspacken").addEventListener("click",Bo);se("los").addEventListener("click",Mu);se("nochmal").addEventListener("click",Yp);se("lesen").addEventListener("click",()=>{let i=se("botschaft");i.hidden=!i.hidden,Bt.classList.toggle("kurz",i.hidden),Bt.scrollTop=0,se("lesen").textContent=i.hidden?"Gru\xDF lesen":"Gru\xDF schlie\xDFen"});se("ueberspringen").addEventListener("click",_u);var Su=window.matchMedia("(pointer: coarse)").matches,P1=!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)&&(!document.featurePolicy||document.featurePolicy.allowsFeature("camera"));function bu(){let i=Su&&P1,e=i&&!We.on;se("tisch").hidden=!e,se("einstieg-hinweis").hidden=!e;let t=se("auspacken");t.textContent=e?"Auf dem Handy auspacken":"Jetzt auspacken",t.className=e?"knopf-fein gross":"knopf-gold gross";let n=se("start-tisch");n.hidden=!i,n.textContent=We.on?"Ohne Kamera spielen":"Auf dem Tisch spielen"}se("tisch").addEventListener("click",async()=>{Ye.unlock(),se("tisch").disabled=!0,await yu(),se("tisch").disabled=!1,setTimeout(Bo,We.on?1200:500)});se("start-tisch").addEventListener("click",()=>{We.on?M1():yu()});bu();var I1=!Su&&!Do&&window.top===window.self&&/^https?:$/.test(location.protocol);function ru(){let i=new URL(location.href);for(let e of["logo","neu","runde","standbild","qualitaet"])i.searchParams.has(e)&&i.searchParams.delete(e);return i.href}var Up="";function Eu(){let i=se("handy"),e=I1&&(nt==="verpackt"||nt==="frieden"&&!Bt.hidden);if(i.hidden=!e,!(!e||Up===ru()))try{let t=(0,Fp.default)(0,"L");t.addData(ru()),t.make();let n=t.getModuleCount(),r=3,s=n+r*2,o=window.devicePixelRatio||1,a=Math.max(2,Math.round(132*o/s)),l=se("handy-code");l.width=s*a,l.height=s*a,l.style.width=s*a/o+"px",l.style.height=s*a/o+"px";let c=l.getContext("2d");c.fillStyle="#f6efdf",c.fillRect(0,0,l.width,l.height),c.fillStyle="#12100c";for(let h=0;h<n;h++)for(let f=0;f<n;f++)t.isDark(h,f)&&c.fillRect((f+r)*a,(h+r)*a,a,a);Up=ru()}catch{i.hidden=!0}}if(Tr){let i={empfaenger:se("f-empfaenger"),firma:se("f-firma"),titel:se("f-titel"),text:se("f-text"),unterschrift:se("f-unterschrift")},e=[0,1,2].map(m=>({name:se("f-name-"+m),rolle:se("f-rolle-"+m)})),t={on:se("f-liste"),prize:se("f-preis"),end:se("f-bis")},n=se("farben"),r=document.createElement("input");r.type="color",r.id="f-farbe",r.setAttribute("aria-label","Eigene Farbe w\xE4hlen");let s=document.createElement("input");s.type="text",s.id="f-hex",s.className="hex",s.maxLength=7,s.spellcheck=!1,s.autocomplete="off",s.placeholder="#1f4da7",s.setAttribute("aria-label","Farbwert, zum Beispiel #1f4da7");let o=()=>{for(let m of Object.keys(i))i[m].value=be[m];e.forEach((m,g)=>{m.name.value=be.team[g].name,m.rolle.value=be.team[g].rolle}),t.on.checked=!!be.bestenliste,document.activeElement!==t.prize&&(t.prize.value=be.bestenliste?be.bestenliste.preis:""),t.end.value=be.bestenliste?be.bestenliste.bis:"",r.value=be.farbe,document.activeElement!==s&&(s.value=be.farbe);for(let m of n.querySelectorAll("button"))m.setAttribute("aria-pressed",String(m.dataset.farbe===be.farbe))},a=m=>{be.farbe=m,o(),mi(),ps({colour:!0,logo:!be.logoImage}),So()};for(let[m,g]of zy){let M=document.createElement("button");M.type="button",M.className="farbe",M.dataset.farbe=m,M.style.background=m,M.title=g,M.setAttribute("aria-label",g),M.addEventListener("click",()=>a(m)),n.appendChild(M)}n.append(r,s),r.addEventListener("input",()=>a(r.value)),s.addEventListener("input",()=>{let m=/^#?([0-9a-f]{6})$/i.exec(s.value.trim());m&&a("#"+m[1].toLowerCase())});for(let m of Object.keys(i))i[m].addEventListener("input",()=>{m==="firma"&&be.unterschrift==="Ihr Team von "+be.firma&&(be.unterschrift="Ihr Team von "+i.firma.value,i.unterschrift.value=be.unterschrift),be[m]=i[m].value,mi(),ps({recipient:m==="empfaenger",logo:m==="firma"&&!be.logoImage}),So()});e.forEach((m,g)=>{for(let M of["name","rolle"])m[M].addEventListener("input",()=>{be.team[g][M]=m[M].value,mi(),So()})});let l=m=>{be.bestenliste=m?Uo({preis:t.prize.value,bis:t.end.value,art:"beispiel"}):null,t.on.checked=m,pc(),So()};t.on.addEventListener("change",()=>l(t.on.checked)),t.prize.addEventListener("input",()=>l(!0)),t.end.addEventListener("input",()=>l(!0)),se("f-logo").addEventListener("change",m=>{let g=m.target.files&&m.target.files[0];if(!g)return;let M=new FileReader;M.onload=async()=>{be.logoImage=await au(String(M.result)),mi(),ps({logo:!0,now:!0})},M.readAsDataURL(g)}),se("logo-beispiel").addEventListener("click",()=>{be.logoImage=null,se("f-logo").value="",mi(),ps({logo:!0,now:!0})}),se("f-gesicht").addEventListener("change",m=>{let g=m.target.files&&m.target.files[0];if(!g)return;let M=new FileReader;M.onload=async()=>{let u=await au(String(M.result));u&&gt.length&&gt[0].model.setFace(i1(u))},M.readAsDataURL(g)}),se("gesicht-weg").addEventListener("click",()=>{se("f-gesicht").value="",gt.length&&gt[0].model.setFace(null)}),se("zuruecksetzen").addEventListener("click",()=>{Object.assign(be,JSON.parse(JSON.stringify(It)),{logoImage:null}),pc(),st={runde:1,rekord:0},Ql(Rr,st),se("f-logo").value="",se("f-gesicht").value="",gt.length&&gt[0].model.setFace(null),o(),mi(),ps({colour:!0,recipient:!0,logo:!0,now:!0}),So()});let c=se("konfig"),h=()=>JSON.stringify({firma:be.firma,logo:"logo-datei.svg",farbe:be.farbe,team:be.team,titel:be.titel,text:be.text,unterschrift:be.unterschrift,...be.bestenliste?{bestenliste:{preis:be.bestenliste.preis,bis:be.bestenliste.bis}}:{}},null,2);se("konfig-zeigen").addEventListener("click",()=>{c.value=h(),se("konfig-feld").hidden=!1,c.focus(),c.select()}),se("konfig-kopieren").addEventListener("click",()=>{c.value=h();let m=()=>{se("konfig-kopieren").textContent="Kopiert",setTimeout(()=>{se("konfig-kopieren").textContent="Kopieren"},1600)},g=()=>{c.focus(),c.select()};navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(c.value).then(m,g):g()});let f=se("tafel-auf"),d=m=>{Tr.hidden=!m,Vn.classList.toggle("anpassen",m),f.setAttribute("aria-expanded",String(m)),m&&o()};f.addEventListener("click",()=>d(Tr.hidden)),se("tafel-zu").addEventListener("click",()=>d(!1)),Tr.addEventListener("submit",m=>m.preventDefault())}function Np(){Vn.classList.add("ohne-3d"),se("einstieg").hidden=!0;for(let i of["startkarte","anzeige","bilanz","aktionen"])se(i).hidden=!0;se("botschaft").hidden=!1,Bt.classList.remove("kurz"),Bt.hidden=!1}function L1(){let i=window.matchMedia("(pointer: coarse)").matches||Math.min(window.screen.width,window.screen.height)<700;rt=Wd(yn,{brand:be.farbe,pixelRatioCap:2,samples:i?0:4}),St=Gd({colour:be.farbe}),rt.scene.add(St.group);let e=Jd();No=wr.map(s=>{let o=Qd(e);return o.position.copy(s),rt.scene.add(o),{mesh:o,size:0,speed:0,goal:0}}),ou=e.snow,su=Array.from({length:12},()=>{let s=jd(e);return rt.scene.add(s),s}),ds=ip(be.farbe),Fi.ball=new at({roughness:.35,emissiveIntensity:.25});let t=new at({color:"#f6d27a",roughness:.3,metalness:.4,emissive:"#d9952a",emissiveIntensity:.9}),n={schaufel:Yh(ds),farbe:rp(ds),stern:sp(ds),sweep:Yh(ds,{shadow:!1})};for(let s of Object.values(n))s.visible=!1,rt.scene.add(s);Bi=document.createElement("div"),Bi.className="fund",Bi.hidden=!0,Bi.append(document.createElement("i"),document.createElement("em")),hc.appendChild(Bi),Qn=ep(rt.sprite),rt.scene.add(Qn.points),rt.scaled.push(Qn);let r=[[kp],[wr[0],wr[2]],[wr[1],wr[3]]];gt=Wy.map((s,o)=>{let a=$d(e,{kind:s,wool:be.farbe,trim:Hy,moustache:be.team[o].bart!==!1});a.root.position.copy(r[o][0]),rt.scene.add(a.root);let l=document.createElement("div");return l.className="schild",l.hidden=!0,l.append(document.createElement("strong"),document.createElement("span")),hc.appendChild(l),{model:a,label:l,actor:Kd(a,{phase:o*2.1,restYaw:.2}),places:r[o],points:o===0?30:10,style:Xy[o],name:"",lines:{...Sp[o],hit:(be.team[o].sprueche||[]).length?be.team[o].sprueche:Sp[o].hit}}}),zp(),wt=fp({camera:rt.camera,size:rt.size,cast:gt,balls:su,snowBall:ou,goldBall:t,puffs:Qn,splats:Io,sound:Ye,show:Fo,toys:n,paint:Fi,toySpot:t1,boxTop:ac,teamLine:Yy})}async function D1(){await Promise.all([Ky(),$y()]),Jy(),fc=xp({brand:Do?"":Kn,backend:uc,search:location.search}),fc("geoeffnet"),jn&&(Rr+="-ruhig"),Vn.classList.toggle("ruhig",jn),st=mp(Rr),/[?&]neu\b/.test(location.search)&&(st={runde:1,rekord:0},Ql(Rr,st));let i=/[?&]runde=(\d{1,2})\b/.exec(location.search);i&&(st.runde=Math.max(1,Number(i[1]))),Qy(),mi();let e=Promise.all([document.fonts.load('italic 600 96px "Cormorant Garamond"'),document.fonts.load('600 96px "Cormorant Garamond"'),document.fonts.load("500 46px Jost")]).catch(()=>{});await Promise.race([e,new Promise(r=>setTimeout(r,2500))]),be.logoImage=await au(It.logo);try{L1()}catch{Np();return}mi(),St.setRecipient(be.empfaenger),St.setLogo(pu());let t=()=>{rt.resize(yn.clientWidth,yn.clientHeight),Io.resize(),e1()};yn.addEventListener("webglcontextlost",r=>{r.preventDefault(),Np()});let n=/[?&]qualitaet=([012])/.exec(location.search);n&&rt.setQuality(Number(n[1])),new ResizeObserver(t).observe(yn),t(),vi("verpackt"),Vn.classList.add("bereit"),window.grussTest={vor(r){for(let s=0;s<r-1e-6;s+=1/60)Eo(1/60,.2);uu()},rechne(r){for(let s=0;s<r-1e-6;s+=1/60)Eo(1/60,.2)},tippe:Bo,los:Mu,wirf:(r,s)=>wt.tap(r,s),wurf:r=>wt.launchAt(gt[r]),phase:()=>nt,kopf:r=>wt.toScreen(wt.headOf(gt[r])),oben:()=>gt.map(r=>r.actor.goal>.5&&r.actor.up>.6),stand:()=>wt.score(),anflug:()=>wt.incoming(),fund:()=>wt.toy(),lage:()=>wt.state(),wirfAus:r=>wt.dropToy(r),runde:r=>(r&&(st.runde=r,mu()),st.runde),fortschritt:()=>({...st}),ergebnis:()=>In,weiter:Yp,figur:r=>gt[r],serie:r=>wt.setStreak(r),ohneKlatsch:()=>{Io.add=()=>{}},ton:Ye,kamera:yu,kameraAn:()=>We.on,drehe:(r,s,o)=>xu({alpha:r,beta:s,gamma:o}),mitte:()=>wt.toScreen(new D(0,.1,0)),bisKarte:()=>{for(let r=0;r<3e3&&nt!=="karte";r++)Eo(1/60,.2);return nt},ueberspringe:_u,ohneLektion:()=>wt.skipLesson(),hinweis:()=>wt.hint(),ruhig:()=>jn,liste:()=>Mn},/[?&]standbild\b/.test(location.search)?(Eo(0,1),uu()):requestAnimationFrame(Xp)}D1();})();
