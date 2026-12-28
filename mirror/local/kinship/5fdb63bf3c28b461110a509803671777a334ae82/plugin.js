var de=globalThis,ue=de.ShadowRoot&&(de.ShadyCSS===void 0||de.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Re=Symbol(),nt=new WeakMap,Y=class{constructor(e,t,a){if(this._$cssResult$=!0,a!==Re)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(ue&&e===void 0){let a=t!==void 0&&t.length===1;a&&(e=nt.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),a&&nt.set(t,e))}return e}toString(){return this.cssText}},pe=o=>new Y(typeof o=="string"?o:o+"",void 0,Re),Be=(o,...e)=>{let t=o.length===1?o[0]:e.reduce((a,r,s)=>a+(f=>{if(f._$cssResult$===!0)return f.cssText;if(typeof f=="number")return f;throw Error("Value passed to 'css' function must be a 'css' function result: "+f+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+o[s+1],o[0]);return new Y(t,o,Re)},mt=(o,e)=>{if(ue)o.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let a=document.createElement("style"),r=de.litNonce;r!==void 0&&a.setAttribute("nonce",r),a.textContent=t.cssText,o.appendChild(a)}},De=ue?o=>o:o=>o instanceof CSSStyleSheet?(e=>{let t="";for(let a of e.cssRules)t+=a.cssText;return pe(t)})(o):o;var{is:Kt,defineProperty:Jt,getOwnPropertyDescriptor:Qt,getOwnPropertyNames:Zt,getOwnPropertySymbols:Yt,getPrototypeOf:ea}=Object,ne=globalThis,xt=ne.trustedTypes,ta=xt?xt.emptyScript:"",aa=ne.reactiveElementPolyfillSupport,ee=(o,e)=>o,Te={toAttribute(o,e){switch(e){case Boolean:o=o?ta:null;break;case Object:case Array:o=o==null?o:JSON.stringify(o)}return o},fromAttribute(o,e){let t=o;switch(e){case Boolean:t=o!==null;break;case Number:t=o===null?null:Number(o);break;case Object:case Array:try{t=JSON.parse(o)}catch{t=null}}return t}},ct=(o,e)=>!Kt(o,e),ht={attribute:!0,type:String,converter:Te,reflect:!1,useDefault:!1,hasChanged:ct};Symbol.metadata??=Symbol("metadata"),ne.litPropertyMetadata??=new WeakMap;var T=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=ht){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let a=Symbol(),r=this.getPropertyDescriptor(e,a,t);r!==void 0&&Jt(this.prototype,e,r)}}static getPropertyDescriptor(e,t,a){let{get:r,set:s}=Qt(this.prototype,e)??{get(){return this[t]},set(f){this[t]=f}};return{get:r,set(f){let i=r?.call(this);s?.call(this,f),this.requestUpdate(e,i,a)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??ht}static _$Ei(){if(this.hasOwnProperty(ee("elementProperties")))return;let e=ea(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(ee("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ee("properties"))){let t=this.properties,a=[...Zt(t),...Yt(t)];for(let r of a)this.createProperty(r,t[r])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[a,r]of t)this.elementProperties.set(a,r)}this._$Eh=new Map;for(let[t,a]of this.elementProperties){let r=this._$Eu(t,a);r!==void 0&&this._$Eh.set(r,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let a=new Set(e.flat(1/0).reverse());for(let r of a)t.unshift(De(r))}else e!==void 0&&t.push(De(e));return t}static _$Eu(e,t){let a=t.attribute;return a===!1?void 0:typeof a=="string"?a:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let a of t.keys())this.hasOwnProperty(a)&&(e.set(a,this[a]),delete this[a]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return mt(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,a){this._$AK(e,a)}_$ET(e,t){let a=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,a);if(r!==void 0&&a.reflect===!0){let s=(a.converter?.toAttribute!==void 0?a.converter:Te).toAttribute(t,a.type);this._$Em=e,s==null?this.removeAttribute(r):this.setAttribute(r,s),this._$Em=null}}_$AK(e,t){let a=this.constructor,r=a._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let s=a.getPropertyOptions(r),f=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:Te;this._$Em=r;let i=f.fromAttribute(t,s.type);this[r]=i??this._$Ej?.get(r)??i,this._$Em=null}}requestUpdate(e,t,a,r=!1,s){if(e!==void 0){let f=this.constructor;if(r===!1&&(s=this[e]),a??=f.getPropertyOptions(e),!((a.hasChanged??ct)(s,t)||a.useDefault&&a.reflect&&s===this._$Ej?.get(e)&&!this.hasAttribute(f._$Eu(e,a))))return;this.C(e,t,a)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:a,reflect:r,wrapped:s},f){a&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,f??t??this[e]),s!==!0||f!==void 0)||(this._$AL.has(e)||(this.hasUpdated||a||(t=void 0),this._$AL.set(e,t)),r===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,s]of this._$Ep)this[r]=s;this._$Ep=void 0}let a=this.constructor.elementProperties;if(a.size>0)for(let[r,s]of a){let{wrapped:f}=s,i=this[r];f!==!0||this._$AL.has(r)||i===void 0||this.C(r,void 0,s,i)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(a=>a.hostUpdate?.()),this.update(t)):this._$EM()}catch(a){throw e=!1,this._$EM(),a}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};T.elementStyles=[],T.shadowRootOptions={mode:"open"},T[ee("elementProperties")]=new Map,T[ee("finalized")]=new Map,aa?.({ReactiveElement:T}),(ne.reactiveElementVersions??=[]).push("2.1.2");var Le=globalThis,gt=o=>o,me=Le.trustedTypes,bt=me?me.createPolicy("lit-html",{createHTML:o=>o}):void 0,Ee="$lit$",F=`lit$${Math.random().toFixed(9).slice(2)}$`,qe="?"+F,ra=`<${qe}>`,z=document,ae=()=>z.createComment(""),re=o=>o===null||typeof o!="object"&&typeof o!="function",Ue=Array.isArray,At=o=>Ue(o)||typeof o?.[Symbol.iterator]=="function",Fe=`[ 	
\f\r]`,te=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ct=/-->/g,vt=/>/g,H=RegExp(`>|${Fe}(?:([^\\s"'>=/]+)(${Fe}*=${Fe}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),wt=/'/g,St=/"/g,$t=/^(?:script|style|textarea|title)$/i,He=o=>(e,...t)=>({_$litType$:o,strings:e,values:t}),x=He(1),kt=He(2),wa=He(3),L=Symbol.for("lit-noChange"),h=Symbol.for("lit-nothing"),yt=new WeakMap,O=z.createTreeWalker(z,129);function Pt(o,e){if(!Ue(o)||!o.hasOwnProperty("raw"))throw Error("invalid template strings array");return bt!==void 0?bt.createHTML(e):e}var Mt=(o,e)=>{let t=o.length-1,a=[],r,s=e===2?"<svg>":e===3?"<math>":"",f=te;for(let i=0;i<t;i++){let l=o[i],u,b,d=-1,c=0;for(;c<l.length&&(f.lastIndex=c,b=f.exec(l),b!==null);)c=f.lastIndex,f===te?b[1]==="!--"?f=Ct:b[1]!==void 0?f=vt:b[2]!==void 0?($t.test(b[2])&&(r=RegExp("</"+b[2],"g")),f=H):b[3]!==void 0&&(f=H):f===H?b[0]===">"?(f=r??te,d=-1):b[1]===void 0?d=-2:(d=f.lastIndex-b[2].length,u=b[1],f=b[3]===void 0?H:b[3]==='"'?St:wt):f===St||f===wt?f=H:f===Ct||f===vt?f=te:(f=H,r=void 0);let m=f===H&&o[i+1].startsWith("/>")?" ":"";s+=f===te?l+ra:d>=0?(a.push(u),l.slice(0,d)+Ee+l.slice(d)+F+m):l+F+(d===-2?i:m)}return[Pt(o,s+(o[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),a]},oe=class o{constructor({strings:e,_$litType$:t},a){let r;this.parts=[];let s=0,f=0,i=e.length-1,l=this.parts,[u,b]=Mt(e,t);if(this.el=o.createElement(u,a),O.currentNode=this.el.content,t===2||t===3){let d=this.el.content.firstChild;d.replaceWith(...d.childNodes)}for(;(r=O.nextNode())!==null&&l.length<i;){if(r.nodeType===1){if(r.hasAttributes())for(let d of r.getAttributeNames())if(d.endsWith(Ee)){let c=b[f++],m=r.getAttribute(d).split(F),S=/([.?@])?(.*)/.exec(c);l.push({type:1,index:s,name:S[2],strings:m,ctor:S[1]==="."?he:S[1]==="?"?ce:S[1]==="@"?ge:V}),r.removeAttribute(d)}else d.startsWith(F)&&(l.push({type:6,index:s}),r.removeAttribute(d));if($t.test(r.tagName)){let d=r.textContent.split(F),c=d.length-1;if(c>0){r.textContent=me?me.emptyScript:"";for(let m=0;m<c;m++)r.append(d[m],ae()),O.nextNode(),l.push({type:2,index:++s});r.append(d[c],ae())}}}else if(r.nodeType===8)if(r.data===qe)l.push({type:2,index:s});else{let d=-1;for(;(d=r.data.indexOf(F,d+1))!==-1;)l.push({type:7,index:s}),d+=F.length-1}s++}}static createElement(e,t){let a=z.createElement("template");return a.innerHTML=e,a}};function I(o,e,t=o,a){if(e===L)return e;let r=a!==void 0?t._$Co?.[a]:t._$Cl,s=re(e)?void 0:e._$litDirective$;return r?.constructor!==s&&(r?._$AO?.(!1),s===void 0?r=void 0:(r=new s(o),r._$AT(o,t,a)),a!==void 0?(t._$Co??=[])[a]=r:t._$Cl=r),r!==void 0&&(e=I(o,r._$AS(o,e.values),r,a)),e}var xe=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:a}=this._$AD,r=(e?.creationScope??z).importNode(t,!0);O.currentNode=r;let s=O.nextNode(),f=0,i=0,l=a[0];for(;l!==void 0;){if(f===l.index){let u;l.type===2?u=new W(s,s.nextSibling,this,e):l.type===1?u=new l.ctor(s,l.name,l.strings,this,e):l.type===6&&(u=new be(s,this,e)),this._$AV.push(u),l=a[++i]}f!==l?.index&&(s=O.nextNode(),f++)}return O.currentNode=z,r}p(e){let t=0;for(let a of this._$AV)a!==void 0&&(a.strings!==void 0?(a._$AI(e,a,t),t+=a.strings.length-2):a._$AI(e[t])),t++}},W=class o{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,a,r){this.type=2,this._$AH=h,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=a,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=I(this,e,t),re(e)?e===h||e==null||e===""?(this._$AH!==h&&this._$AR(),this._$AH=h):e!==this._$AH&&e!==L&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):At(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==h&&re(this._$AH)?this._$AA.nextSibling.data=e:this.T(z.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:a}=e,r=typeof a=="number"?this._$AC(e):(a.el===void 0&&(a.el=oe.createElement(Pt(a.h,a.h[0]),this.options)),a);if(this._$AH?._$AD===r)this._$AH.p(t);else{let s=new xe(r,this),f=s.u(this.options);s.p(t),this.T(f),this._$AH=s}}_$AC(e){let t=yt.get(e.strings);return t===void 0&&yt.set(e.strings,t=new oe(e)),t}k(e){Ue(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,a,r=0;for(let s of e)r===t.length?t.push(a=new o(this.O(ae()),this.O(ae()),this,this.options)):a=t[r],a._$AI(s),r++;r<t.length&&(this._$AR(a&&a._$AB.nextSibling,r),t.length=r)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let a=gt(e).nextSibling;gt(e).remove(),e=a}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},V=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,a,r,s){this.type=1,this._$AH=h,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=s,a.length>2||a[0]!==""||a[1]!==""?(this._$AH=Array(a.length-1).fill(new String),this.strings=a):this._$AH=h}_$AI(e,t=this,a,r){let s=this.strings,f=!1;if(s===void 0)e=I(this,e,t,0),f=!re(e)||e!==this._$AH&&e!==L,f&&(this._$AH=e);else{let i=e,l,u;for(e=s[0],l=0;l<s.length-1;l++)u=I(this,i[a+l],t,l),u===L&&(u=this._$AH[l]),f||=!re(u)||u!==this._$AH[l],u===h?e=h:e!==h&&(e+=(u??"")+s[l+1]),this._$AH[l]=u}f&&!r&&this.j(e)}j(e){e===h?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},he=class extends V{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===h?void 0:e}},ce=class extends V{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==h)}},ge=class extends V{constructor(e,t,a,r,s){super(e,t,a,r,s),this.type=5}_$AI(e,t=this){if((e=I(this,e,t,0)??h)===L)return;let a=this._$AH,r=e===h&&a!==h||e.capture!==a.capture||e.once!==a.once||e.passive!==a.passive,s=e!==h&&(a===h||r);r&&this.element.removeEventListener(this.name,this,a),s&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},be=class{constructor(e,t,a){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=a}get _$AU(){return this._$AM._$AU}_$AI(e){I(this,e)}},_t={M:Ee,P:F,A:qe,C:1,L:Mt,R:xe,D:At,V:I,I:W,H:V,N:ce,U:ge,B:he,F:be},oa=Le.litHtmlPolyfillSupport;oa?.(oe,W),(Le.litHtmlVersions??=[]).push("3.3.3");var Rt=(o,e,t)=>{let a=t?.renderBefore??e,r=a._$litPart$;if(r===void 0){let s=t?.renderBefore??null;a._$litPart$=r=new W(e.insertBefore(ae(),s),s,void 0,t??{})}return r._$AI(o),r};var Oe=globalThis,q=class extends T{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Rt(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return L}};q._$litElement$=!0,q.finalized=!0,Oe.litElementHydrateSupport?.({LitElement:q});var sa=Oe.litElementPolyfillSupport;sa?.({LitElement:q});(Oe.litElementVersions??=[]).push("4.2.2");var Bt={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Dt=o=>(...e)=>({_$litDirective$:o,values:e}),Ce=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,a){this._$Ct=e,this._$AM=t,this._$Ci=a}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};var{I:fa}=_t,Tt=o=>o;var Ft=()=>document.createComment(""),X=(o,e,t)=>{let a=o._$AA.parentNode,r=e===void 0?o._$AB:e._$AA;if(t===void 0){let s=a.insertBefore(Ft(),r),f=a.insertBefore(Ft(),r);t=new fa(s,f,o,o.options)}else{let s=t._$AB.nextSibling,f=t._$AM,i=f!==o;if(i){let l;t._$AQ?.(o),t._$AM=o,t._$AP!==void 0&&(l=o._$AU)!==f._$AU&&t._$AP(l)}if(s!==r||i){let l=t._$AA;for(;l!==s;){let u=Tt(l).nextSibling;Tt(a).insertBefore(l,r),l=u}}}return t},U=(o,e,t=o)=>(o._$AI(e,t),o),la={},Lt=(o,e=la)=>o._$AH=e,Et=o=>o._$AH,ve=o=>{o._$AR(),o._$AA.remove()};var qt=(o,e,t)=>{let a=new Map;for(let r=e;r<=t;r++)a.set(o[r],r);return a},Ut=Dt(class extends Ce{constructor(o){if(super(o),o.type!==Bt.CHILD)throw Error("repeat() can only be used in text expressions")}dt(o,e,t){let a;t===void 0?t=e:e!==void 0&&(a=e);let r=[],s=[],f=0;for(let i of o)r[f]=a?a(i,f):f,s[f]=t(i,f),f++;return{values:s,keys:r}}render(o,e,t){return this.dt(o,e,t).values}update(o,[e,t,a]){let r=Et(o),{values:s,keys:f}=this.dt(e,t,a);if(!Array.isArray(r))return this.ut=f,s;let i=this.ut??=[],l=[],u,b,d=0,c=r.length-1,m=0,S=s.length-1;for(;d<=c&&m<=S;)if(r[d]===null)d++;else if(r[c]===null)c--;else if(i[d]===f[m])l[m]=U(r[d],s[m]),d++,m++;else if(i[c]===f[S])l[S]=U(r[c],s[S]),c--,S--;else if(i[d]===f[S])l[S]=U(r[d],s[S]),X(o,l[S+1],r[d]),d++,S--;else if(i[c]===f[m])l[m]=U(r[c],s[m]),X(o,r[d],r[c]),c--,m++;else if(u===void 0&&(u=qt(f,m,S),b=qt(i,d,c)),u.has(i[d]))if(u.has(i[c])){let B=b.get(f[m]),Q=B!==void 0?r[B]:null;if(Q===null){let Z=X(o,r[d]);U(Z,s[m]),l[m]=Z}else l[m]=U(Q,s[m]),X(o,r[d],Q),r[B]=null;m++}else ve(r[c]),c--;else ve(r[d]),d++;for(;m<=S;){let B=X(o,l[S+1]);U(B,s[m]),l[m++]=B}for(;d<=c;){let B=r[d++];B!==null&&ve(B)}return this.ut=f,Lt(o,l),L}});var Ht=(o,e,t=[])=>{let a=document.createElementNS("http://www.w3.org/2000/svg",o);return Object.keys(e).forEach(r=>{a.setAttribute(r,String(e[r]))}),t.length&&t.forEach(r=>{let s=Ht(...r);a.appendChild(s)}),a},ze=([o,e,t])=>Ht(o,e,t);var p={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var Ie=["svg",p,[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]]];var Ve=["svg",p,[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]]];var Ne=["svg",p,[["path",{d:"M8 2v4"}],["path",{d:"M16 2v4"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2"}],["path",{d:"M3 10h18"}],["path",{d:"M8 14h.01"}],["path",{d:"M12 14h.01"}],["path",{d:"M16 14h.01"}],["path",{d:"M8 18h.01"}],["path",{d:"M12 18h.01"}],["path",{d:"M16 18h.01"}]]];var we=["svg",p,[["path",{d:"M20 6 9 17l-5-5"}]]];var Ge=["svg",p,[["path",{d:"m6 9 6 6 6-6"}]]];var Se=["svg",p,[["path",{d:"m9 18 6-6-6-6"}]]];var We=["svg",p,[["circle",{cx:"12",cy:"18",r:"3"}],["circle",{cx:"6",cy:"6",r:"3"}],["circle",{cx:"18",cy:"6",r:"3"}],["path",{d:"M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9"}],["path",{d:"M12 12v3"}]]];var Xe=["svg",p,[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"}]]];var ye=["svg",p,[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]]];var Ae=["svg",p,[["path",{d:"M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"}],["path",{d:"M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"}]]];var je=["svg",p,[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]]];var Ke=["svg",p,[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]]];var Je=["svg",p,[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]]];var Qe=["svg",p,[["path",{d:"M5 12h14"}]]];var Ze=["svg",p,[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"}]]];var $e=["svg",p,[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"}],["path",{d:"M12 12V8"}]]];var Ye=["svg",p,[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M15 3v18"}]]];var j=["svg",p,[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]]];var et=["svg",p,[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]]];var tt=["svg",p,[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]]];var at=["svg",p,[["circle",{cx:"11",cy:"11",r:"8"}],["path",{d:"m21 21-4.3-4.3"}]]];var rt=["svg",p,[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]]];var ot=["svg",p,[["path",{d:"M8 19a4 4 0 0 1-2.24-7.32A3.5 3.5 0 0 1 9 6.03V6a3 3 0 1 1 6 0v.04a3.5 3.5 0 0 1 3.24 5.65A4 4 0 0 1 16 19Z"}],["path",{d:"M12 19v3"}]]];var ke=["svg",p,[["path",{d:"M2 21a8 8 0 0 1 13.292-6"}],["circle",{cx:"10",cy:"8",r:"5"}],["path",{d:"M19 16v6"}],["path",{d:"M22 19h-6"}]]];var st=["svg",p,[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["circle",{cx:"9",cy:"7",r:"4"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75"}]]];var K=["svg",p,[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]];var A=o=>[o?.profile?.name_given,o?.profile?.name_surname].filter(e=>e&&!/^\.{3}$/.test(e)).join(" ")||o?.profile?.name_display||o?.gramps_id||"Unknown",se=o=>{let e=r=>r?.date?.match(/\b\d{4}\b/)?.[0],t=e(o.profile?.birth),a=e(o.profile?.death);return t&&a?t+" \u2013 "+a:t?"Born "+t:a?"Died "+a:""},R=o=>[o.father_handle,o.mother_handle].filter(Boolean),D=o=>(o.child_ref_list||[]).map(e=>e.ref),Ot=o=>[...new Set(o)];function ia(o,e){let t=new Map(o.map(s=>[s.handle,s])),a=new Map(o.map(s=>[s.handle,{up:[],down:[]}]));for(let s of e){for(let f of D(s))a.get(f)?.up.push(s);for(let f of R(s))a.get(f)?.down.push(s)}return{people:o,families:e,byId:t,links:a,relatives:s=>{let{up:f,down:i}=a.get(s),l=(u,b)=>Ot(u.flatMap(b)).filter(d=>d!==s&&t.has(d));return{Parents:l(f,R),Siblings:l(f,D),Partners:l(i,R),Children:l(i,D)}}}}function zt(o,e,t){let a=[e],r=new Map([[e,null]]);for(let s=0;s<a.length;s++){let f=a[s];if(f===t){let i=[],l=t;for(;l;)i.unshift({h:l,role:r.get(l)?.role||"Start"}),l=r.get(l)?.from;return i}for(let[i,l]of Object.entries(o.relatives(f)))for(let u of l)r.has(u)||(r.set(u,{from:f,role:{Parents:"Parent",Children:"Child",Siblings:"Sibling",Partners:"Partner"}[i]}),a.push(u))}return[]}async function J(o){let e=await o;if(!e||"error"in e)throw new Error(e?.error?.message||e?.error||"Gramps did not respond");return e.data}async function ft(o){let[e,t]=await Promise.all([J(o.apiGet("/api/people/?profile=self&keys=handle,gramps_id,gender,profile")),J(o.apiGet("/api/families/"))]);return ia(e,t)}function fe(o,e,t){let{up:a,down:r}=o.links.get(e);return t==="Father"||t==="Mother"?a.filter(s=>!s[t.toLowerCase()+"_handle"]):t==="Sibling"?a:t==="Partner"?r.filter(s=>R(s).length===1):r}function da(o,e,t,a,r){let s=a&&fe(o,e,t).find(m=>m.handle===a);if(a&&!s)throw new Error("This family has changed. Refresh the tree.");if(!a&&["Father","Mother","Sibling"].includes(t)&&o.links.get(e).up.length)throw new Error("Choose an available parent family.");let f=s?structuredClone(s):{child_ref_list:[],type:"Unknown"};f._class="Family";let i=m=>f.child_ref_list.push({_class:"ChildRef",ref:m});s||(["Father","Mother","Sibling"].includes(t)?i(e):f[o.byId.get(e).gender===0?"mother_handle":"father_handle"]=e),t==="Partner"?f[f.father_handle?"mother_handle":"father_handle"]=r:t==="Father"||t==="Mother"?f[t.toLowerCase()+"_handle"]=r:i(r);let l=R(f),u=D(f);if(e===r||Ot([...l,...u]).length!==l.length+u.length)throw new Error("That person is already in this family.");let b=o.relatives(e);if(Object.values(b).flat().includes(r))throw new Error("These people are already directly related. Review their profiles first.");let d=new Set,c=[...u];for(;c.length;){let m=c.pop();if(l.includes(m))throw new Error("A person cannot be their own ancestor.");d.has(m)||(d.add(m),c.push(...(o.links.get(m)?.down||[]).flatMap(D)))}return f}var ua=()=>crypto.randomUUID().replaceAll("-","").slice(0,28);function pa({given:o,surname:e,gender:t}){return{_class:"Person",handle:ua(),gender:Number(t),primary_name:{_class:"Name",first_name:o.trim(),surname_list:e.trim()?[{_class:"Surname",surname:e.trim(),primary:!0}]:[]}}}async function It(o,e,t,a){let r=await ft(o),s=a.family;if(!r.byId.has(t)||a.existing&&!r.byId.has(a.existing))throw new Error("This person is no longer available. Refresh the tree.");if(s&&JSON.stringify(e.families.find(u=>u.handle===s))!==JSON.stringify(r.families.find(u=>u.handle===s)))throw new Error("Someone edited this family. Refresh and review it before saving.");let f=a.existing?null:pa(a),i=a.existing||f.handle,l=da(r,t,a.role,s,i);if(a.role==="Partner"&&a.married&&(l.type="Married"),!s)await J(o.apiPost("/api/objects/",f?[f,l]:[l]));else{f&&await J(o.apiPost("/api/objects/",[f],{dbChanged:!1}));try{let u=await J(o.apiGet("/api/families/"+s));if(u.change!==l.change||JSON.stringify(R(u))!==JSON.stringify(R(l).filter(d=>d!==i))||JSON.stringify(D(u))!==JSON.stringify(D(l).filter(d=>d!==i)))throw new Error("Family changed. Refresh before linking.");let b={...u,_class:"Family",type:l.type,father_handle:l.father_handle,mother_handle:l.mother_handle,child_ref_list:l.child_ref_list};await J(o.apiPut("/api/families/"+s,b))}catch(u){throw f&&(u.created=i),u}}return i}var Pe=208,N=84,Vt=254,le=166;function Nt(o,e,t,a){let r=[],s=[],f=[],i=new Map;function l(g,v,w){if(!o.byId.has(g)||i.has(g))return null;let n={h:g,x:0,y:v*le,role:w};return i.set(g,n),r.push(n),n}function u(g,v,w){return g.map(n=>l(n,v,w)).filter(Boolean)}function b(g,v=0){g.forEach((w,n)=>w.x=v+(n-(g.length-1)/2)*Vt)}let d=l(e,0,"Focus"),c=o.relatives(e),m=t==="Family"?u(c.Siblings,0,"Sibling"):[],S=t==="Ancestors"?[]:u(c.Partners,0,"Partner"),B=Math.ceil(m.length/2),Q=S.length>1?[S[1]]:[];b([...m.slice(0,B),...Q,d,...S.filter((g,v)=>v!==1),...m.slice(B)]);let Z=[];function dt(g){let v=R(g).map(n=>i.get(n)).filter(Boolean),w=D(g).map(n=>i.get(n)).filter(Boolean);if(!v.length&&w.length>1){let n=w[0].y-N/2;for(let C of w)s.push(`M${C.x} ${n} v-23 H${w[0].x}`)}(v.length&&w.length||v.length===2)&&Z.push({p:v,c:w,f:g})}if(t!=="Descendants"){let g=[d];for(let v=1;v<=a;v++){let w=[];for(let n of g)for(let C of o.links.get(n.h).up){let M=u(R(C),-v,["","Parent","Grandparent","Great-grandparent"][v]||"Ancestor");M.length&&w.push({list:M,x:n.x}),dt(C)}if(g=w.flatMap(n=>n.list),v===1&&g.length)b(g,d.x+(m.reduce((n,C)=>n+C.x,0)-m.length*d.x)/(m.length+1));else{b(g,w.reduce((n,C)=>n+C.x,0)/(w.length||1));for(let n=v-1;n>=1;n--){let C=r.filter(y=>y.y===-n*le),M=C.map(y=>{let _=o.relatives(y.h).Parents.map($=>i.get($)).filter($=>$&&$.y===y.y-le);return _.length?_.reduce(($,_e)=>$+_e.x,0)/_.length:y.x});for(let y=1;y<M.length;y++)M[y]=Math.max(M[y],M[y-1]+Vt);C.forEach((y,_)=>y.x=M[_])}}}}if(t!=="Ancestors"){let g=[d];for(let v=1;v<=a;v++){let w=[];for(let n of g)for(let C of o.links.get(n.h).down){let M=R(C).map(_=>i.get(_)).filter(Boolean),y=u(D(C),v,["","Child","Grandchild","Great-grandchild"][v]||"Descendant");y.length&&w.push({kids:y,x:M.reduce((_,$)=>_+$.x,0)/M.length}),dt(C)}g=w.flatMap(n=>n.kids),b(g,w.reduce((n,C)=>n+C.x,0)/(w.length||1))}}for(let{p:g,c:v,f:w}of Z){let n=g[0],C=g[1],M=C&&n.y===C.y&&!r.some($=>$.y===n.y&&$.x>Math.min(n.x,C.x)&&$.x<Math.max(n.x,C.x)),y=C?(n.x+C.x)/2:n.x,_=M?n.y:n.y+N/2+(C?14:0);C&&C.y===n.y&&(s.push("M"+n.x+" "+n.y+" V"+_+" H"+C.x+" V"+n.y),M&&f.push({x:y,y:_,married:w.type==="Married"}));for(let $ of v){if($.y!==n.y+le)continue;let _e=$.y-N/2,jt=n.y+le/2,ie=Math.sign($.x-y),E=Math.min(11,Math.abs(y-$.x)/2);s.push(`M${y} ${_} V${jt-E} q0 ${E} ${ie*E} ${E} H${$.x-ie*E} q${ie*E} 0 ${ie*E} ${E} V${_e}`)}}let ut=r.map(g=>g.x),pt=r.map(g=>g.y);return{nodes:r,edges:s,couples:f,left:Math.min(...ut)-Pe/2,right:Math.max(...ut)+Pe/2,top:Math.min(...pt)-N/2,bottom:Math.max(...pt)+N/2}}var Gt=`:host {
  display: block;
  container-type: inline-size;
  --height: calc(100dvh - 115px);
}
* {
  box-sizing: border-box;
}
main,
dialog,
.status {
  --bg: #f7f8f4;
  --paper: #fff;
  --ink: #1b332f;
  --muted: #62736e;
  --line: #dbe4df;
  --pine: #176453;
  --soft: #e1f0e9;
  --dot: #dce4dd;
  --wire: #90a9a0;
  --shadow: 0 3px 9px #14392e09, 0 1px 2px #17382e08;
  font:
    14px/1.4 'Inter',
    'Roboto',
    system-ui,
    sans-serif;
  color: var(--ink);
  background: var(--paper);
  color-scheme: light;
}
.dark,
.dark dialog {
  --bg: #101e1d;
  --paper: #1e302f;
  --ink: #f0f5ee;
  --muted: #a3bbb4;
  --line: #394e49;
  --pine: #96e2c3;
  --soft: #274b42;
  --dot: #223735;
  --wire: #70978b;
  color-scheme: dark;
}
main {
  display: flex;
  flex-direction: column;
  position: relative;
  isolation: isolate;
  height: max(480px, var(--height));
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 19px;
}
main.wide {
  position: fixed;
  inset: 0;
  z-index: 10000;
  height: 100dvh;
  border-radius: 0;
}
button,
select,
input {
  font: inherit;
  color: inherit;
  background: none;
  border: 0;
  outline-offset: 3px;
}
button,
select {
  cursor: pointer;
}
button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  border-radius: 9px;
  font-weight: 550;
  padding: 8px 12px;
  transition:
    background 0.15s,
    color 0.15s;
}
button:disabled {
  cursor: default;
  opacity: 0.4;
}
button:hover:enabled {
  background: var(--bg);
}
button:focus-visible,
input:focus-visible,
select:focus-visible {
  outline: 2px solid #46af99;
}
svg {
  flex-shrink: 0;
  stroke-width: 1.8;
}
button.primary,
.toast {
  color: white;
  background: #14604e;
  box-shadow: var(--shadow);
}
button.primary {
  padding: 11px 17px;
  font-weight: 600;
  border-radius: 11px;
}
button.primary:hover:enabled {
  background: #0a493c;
}
.tool {
  padding: 0;
  width: 34px;
  height: 34px;
  color: var(--muted);
  flex-shrink: 0;
}
header,
.right,
.brand,
.search,
.floating,
.workspace,
.meta,
.bio p,
h3,
.title,
.target,
.roles,
.tabs,
.pair,
.actions,
.toast {
  display: flex;
  align-items: center;
}
header {
  height: 76px;
  gap: 28px;
  padding: 0 21px;
  flex: none;
  border-bottom: 1px solid var(--line);
  z-index: 3;
}
.brand {
  color: var(--pine);
  font:
    bold 27px Georgia,
    serif;
  letter-spacing: -1.1px;
  gap: 7px;
}
.brand svg {
  stroke-width: 2;
}
.right {
  margin-left: auto;
  gap: 6px;
}
.add {
  margin-left: 9px;
}
.search {
  position: relative;
  background: var(--bg);
  border: 1px solid var(--line);
  border-radius: 12px;
  height: 40px;
  padding: 0 11px;
  color: var(--muted);
  gap: 9px;
  flex: 1;
  min-width: 0;
  max-width: 380px;
}
.search input {
  flex: 1;
  padding: 0;
  width: 100%;
  color: var(--ink);
  outline: none;
}
.search input::placeholder {
  color: var(--muted);
}
.search:focus-within {
  border-color: var(--pine);
}
kbd {
  font: 13px system-ui;
  border-radius: 5px;
  border: 1px solid var(--line);
  background: var(--paper);
  padding: 1px 6px;
}
.matches {
  overflow: auto;
  max-height: 230px;
}
.search .matches {
  position: absolute;
  top: 47px;
  left: 0;
  min-width: 270px;
  width: 100%;
  background: var(--paper);
  color: var(--ink);
  padding: 6px;
  box-shadow: 0 8px 30px #152c2521;
  border: 1px solid var(--line);
  border-radius: 12px;
  max-height: min(430px, 60vh);
}
.matches button,
.row {
  width: 100%;
  gap: 11px;
  text-align: left;
  justify-content: flex-start;
  padding: 7px 6px;
  font-weight: 550;
  overflow-wrap: anywhere;
}
.row svg,
.target button,
h3 button {
  margin-left: auto;
  color: var(--muted);
}
.workspace {
  min-height: 0;
  flex: 1;
  align-items: stretch;
  position: relative;
}
.canvas {
  flex: 1;
  position: relative;
  overflow: hidden;
  touch-action: none;
  user-select: none;
  cursor: grab;
  background:
    radial-gradient(var(--dot) 0.9px, transparent 1px) 0 0/19px 19px,
    var(--bg);
}
.canvas:active {
  cursor: grabbing;
}
.world {
  position: absolute;
  transform-origin: 0 0;
  will-change: transform;
}
.floating {
  position: absolute;
  padding: 4px;
  background: var(--paper);
  border: 1px solid var(--line);
  border-radius: 13px;
  box-shadow: var(--shadow);
  cursor: auto;
  gap: 2px;
}
.modes {
  top: 19px;
  left: 50%;
  transform: translateX(-50%);
  white-space: nowrap;
}
.modes button,
.modes label,
.percent {
  font-size: 13px;
  color: var(--muted);
}
button[aria-pressed='true'],
button[aria-pressed='true']:hover:enabled {
  color: var(--pine);
  background: var(--soft);
  font-weight: 650;
}
.modes label {
  display: flex;
  align-items: center;
  position: relative;
  border-left: 1px solid var(--line);
  margin-left: 4px;
  margin-right: 7px;
}
.modes label svg {
  position: absolute;
  right: 0;
  pointer-events: none;
}
.modes select {
  appearance: none;
  padding: 5px 17px 5px 12px;
}
.nav,
.zoom {
  bottom: 18px;
}
.nav {
  left: 18px;
}
.zoom {
  right: 18px;
}
.percent {
  padding: 6px;
  width: 49px;
  font-variant-numeric: tabular-nums;
}
.zoom .tool:last-child {
  border-left: 1px solid var(--line);
  border-radius: 0 8px 8px 0;
  width: 40px;
}
.count {
  position: absolute;
  bottom: 32px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 12px;
  color: var(--muted);
  background: var(--bg);
}
.lines {
  position: absolute;
  overflow: visible;
  pointer-events: none;
  stroke: var(--wire);
  fill: none;
  stroke-width: 2;
  stroke-linejoin: round;
}
.heart {
  display: grid;
  place-items: center;
  position: absolute;
  transform: translate(-50%, -50%);
  height: 26px;
  width: 26px;
  border-radius: 50%;
  background: var(--paper);
  color: var(--muted);
  border: 1px solid var(--line);
}
.heart svg.lucide-heart,
.heart svg:has(path[d^='M19']) {
  color: #ce846d;
}
.heart svg:has(path:only-child) {
  fill: #d78072;
  stroke: #d78072;
}
.node {
  position: absolute;
  background: var(--paper);
  width: 208px;
  height: 84px;
  border-radius: 16px;
  box-shadow:
    0 4px 10px #1536270a,
    0 1px 3px #1536270d;
  border: 1px solid var(--line);
  transition:
    border-color 0.15s,
    box-shadow 0.15s;
}
.node:hover,
.node:focus-within {
  border-color: var(--pine);
  box-shadow: 0 5px 18px #173e3120;
}
.person,
.person:hover:enabled {
  width: 100%;
  height: 100%;
  justify-content: flex-start;
  text-align: left;
  gap: 11px;
  border-radius: inherit;
  padding: 0 14px;
  background: none;
}
.person b {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  font-size: 15px;
  line-height: 1.19;
  letter-spacing: -0.25px;
  font-weight: 650;
  overflow-wrap: anywhere;
}
small {
  display: block;
  font-size: 12px;
  color: var(--muted);
  font-weight: 450;
}
.person small {
  margin-top: 4px;
  font-size: 13px;
}
.quick {
  position: absolute;
  border-radius: 50%;
  width: 26px;
  height: 26px;
  bottom: -10px;
  right: 10px;
  padding: 0;
  background: var(--paper);
  border: 1px solid var(--line);
  box-shadow: var(--shadow);
  color: var(--pine);
}
.quick:hover:enabled,
.focus .quick {
  background: #f8d99a;
  color: #233733;
  border-color: #f8d99a;
}
.quick svg {
  stroke-width: 2.4;
}
.focus,
.focus:hover {
  background: #155748;
  border-color: #155748;
  color: #fff;
  box-shadow:
    0 0 0 3px var(--bg),
    0 0 0 5px #72ac96,
    0 6px 16px #15423529;
}
.focus small {
  color: #dbebe3;
}
.avatar {
  background: var(--tint);
  color: var(--fg);
  display: inline-grid;
  place-items: center;
  font-weight: 650;
  width: 33px;
  height: 33px;
  font-size: 12px;
  border-radius: 50%;
  flex: none;
  letter-spacing: -0.25px;
}
.person .avatar {
  width: 43px;
  height: 43px;
  font-size: 15px;
}
.c0 {
  --tint: #f7e4ba;
  --fg: #865c1d;
}
.c1 {
  --tint: #e7dff4;
  --fg: #695282;
}
.c2 {
  --tint: #d5e9d9;
  --fg: #316747;
}
.c3 {
  --tint: #fadfd6;
  --fg: #954a3d;
}
.c4 {
  --tint: #d5e7f7;
  --fg: #385d85;
}
.c5 {
  --tint: #ceeae7;
  --fg: #23615c;
}
aside {
  width: clamp(275px, 24%, 340px);
  background: var(--paper);
  border-left: 1px solid var(--line);
  display: flex;
  flex-direction: column;
  position: relative;
}
.scroll {
  flex: 1;
  overflow: auto;
  scrollbar-width: thin;
  scrollbar-color: var(--line) transparent;
}
.cover {
  height: 104px;
  background-size: cover;
  background-position: center;
  padding: 10px;
  text-align: right;
}
.cover button {
  background: #fffc;
  color: #28483d;
  border-radius: 50%;
  width: 28px;
  height: 28px;
}
.bio,
.group {
  padding: 0 0 16px;
  margin: 0 21px;
  border-bottom: 1px solid var(--line);
}
.big {
  width: 68px;
  height: 68px;
  font: bold 24px Georgia;
  border: 4px solid var(--paper);
  margin-top: -34px;
  vertical-align: top;
}
h2 {
  font:
    bold 25px/1.16 Georgia,
    serif;
  letter-spacing: -0.6px;
  margin: 7px 0;
  overflow-wrap: anywhere;
}
.meta,
.bio p {
  color: var(--muted);
  font-size: 13px;
}
.bio p {
  gap: 7px;
  margin: 7px 0 0;
}
.meta {
  margin-bottom: 12px;
}
.group {
  padding: 9px 0 12px;
}
.group:last-child {
  border: 0;
}
.group > small {
  padding: 4px 0;
}
h3 {
  gap: 7px;
  font-weight: 650;
  font-size: 14px;
  margin: 0 0 3px;
  min-height: 34px;
}
h3 small {
  border-radius: 8px;
  background: var(--bg);
  padding: 1px 6px;
  font-size: 11px;
}
h3 button.tool {
  color: var(--pine);
}
footer {
  padding: 13px 18px;
  border-top: 1px solid var(--line);
}
footer button {
  width: 100%;
  height: 39px;
  color: var(--pine);
  border: 1px solid var(--line);
}
dialog {
  width: min(475px, 95%);
  border: 1px solid var(--line);
  border-radius: 20px;
  box-shadow: 0 25px 75px #071e2233;
  padding: 23px;
  max-height: 93dvh;
}
dialog::backdrop {
  background: #102e2860;
  backdrop-filter: blur(3px);
}
fieldset {
  padding: 0;
  margin: 0;
  border: 0;
  min-width: 0;
}
.title {
  justify-content: space-between;
}
.target {
  color: var(--muted);
  gap: 10px;
  margin: 13px 0 19px;
  overflow-wrap: anywhere;
}
.roles,
.tabs {
  gap: 3px;
}
.roles button,
.tabs button {
  flex: 1;
  padding: 9px 4px;
  font-size: 13px;
}
.roles button {
  border: 1px solid var(--line);
}
.tabs {
  background: var(--bg);
  padding: 4px;
  border-radius: 11px;
  margin: 21px 0 14px;
}
dialog label {
  display: block;
  font-size: 13px;
  font-weight: 600;
  margin: 14px 0 7px;
  flex: 1;
}
dialog input:not([type='checkbox']),
dialog select {
  width: 100%;
  background: var(--bg);
  border: 1px solid var(--line);
  height: 43px;
  border-radius: 9px;
  padding: 0 11px;
  margin-top: 6px;
  font-weight: 400;
  font-size: 15px;
}
.pair {
  gap: 12px;
}
.pair label {
  min-width: 0;
  margin: 0;
}
.actions {
  gap: 10px;
  margin-top: 23px;
  justify-content: flex-end;
}
.warning {
  background: #fff1db;
  color: #754419;
  border-radius: 9px;
  font-size: 13px;
  padding: 10px;
}
.warning button {
  text-decoration: underline;
}
.toast {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  bottom: 74px;
  gap: 12px;
  padding: 7px 13px;
  border-radius: 12px;
}
.toast button {
  color: white;
  text-decoration: underline;
}
.toast button:hover:enabled {
  background: #ffffff22;
}
.status {
  padding: 32px;
  text-align: center;
}
@container (max-width:860px) {
  .count {
    display: none;
  }
  .modes button {
    padding: 9px;
  }
  .modes button svg {
    display: none;
  }
  header {
    gap: 14px;
    padding: 0 12px;
  }
  .right {
    gap: 0;
  }
}
@container (max-width:759px) {
  aside {
    position: absolute;
    inset: 0 0 0 auto;
    box-shadow: -9px 0 38px #001c1c20;
    width: min(330px, 94%);
  }
  header {
    height: 60px;
  }
  .brand {
    font-size: 0;
    gap: 0;
  }
  button.primary.add {
    padding: 9px;
    margin-left: 3px;
  }
  .add span,
  kbd {
    display: none;
  }
  .search .matches {
    left: -42px;
  }
  .modes button,
  .modes label {
    font-size: 12px;
  }
  .zoom {
    right: 7px;
  }
  .nav {
    left: 7px;
  }
  .canvas .tool {
    width: 29px;
  }
  .modes label {
    margin-left: 0;
  }
  .modes select {
    padding-left: 6px;
  }
  .toast {
    min-width: 80%;
  }
}
@container (max-width:460px) {
  header {
    padding: 0 6px;
    gap: 6px;
  }
  .search {
    padding: 0 6px;
    gap: 4px;
    font-size: 12px;
  }
  .modes button {
    padding: 8px 5px;
  }
  .modes {
    gap: 0;
  }
  .canvas .tool {
    width: 27px;
  }
  .brand {
    display: none;
  }
  .search .matches {
    left: -2px;
  }
  .right .tool {
    width: 29px;
  }
  .percent {
    width: 41px;
  }
  .zoom .tool:last-child {
    width: 29px;
  }
}
.big {
  position: relative;
}
.route {
  position: relative;
  isolation: isolate;
}
.route:before {
  content: '';
  position: absolute;
  inset: 26px auto 26px 22px;
  border-left: 1px solid var(--wire);
  z-index: -1;
}
@container (max-width:759px) {
  .quick {
    height: 34px;
    width: 34px;
    bottom: -15px;
  }
}
@media (max-width: 520px) {
  dialog {
    padding: 13px;
  }
  .roles button {
    font-size: 12px;
  }
}
.cover {
  position: relative;
  isolation: isolate;
}
.cover img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: -1;
}
`;var Wt='data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 145">%0A<defs>%0A <linearGradient id="sky" x2=".1" y2="1"><stop stop-color="%23bfdad2"/><stop offset=".82" stop-color="%23f9e6b9"/></linearGradient>%0A <g id="tree"><path d="M0 0l-6 18 3-1-6 12 4-1-7 14 5-1-8 14 13-3v9h4v-9l13 3-8-14 5 1-7-14 4 1-6-12 3 1z"/></g>%0A</defs>%0A<rect width="400" height="145" fill="url(%23sky)"/>%0A<circle cx="265" cy="55" r="28" fill="%23fff6cf"/>%0A<path fill="%23afc4ad" d="M0 66Q27 36 54 47L161 82Q193 78 213 68T269 72Q318 41 369 56L400 50V145H0"/>%0A<path fill="%2387ad99" d="M0 33Q46 45 76 65T160 91Q226 101 257 85T400 47V145H0"/>%0A<path fill="%23538b7d" d="M0 58Q43 84 83 80T190 107Q298 95 333 75T400 65V145H0"/>%0A<path fill="%23366d62" d="M0 78Q110 79 204 126Q288 78 400 89V145H0"/>%0A<g fill="%2324554d">%0A<use href="%23tree" transform="translate(0 82.875) scale(0.625)"/><use href="%23tree" transform="translate(8 84.98508676130737) scale(0.600175449866972)"/><use href="%23tree" transform="translate(16 86.01297616882547) scale(0.5880826333079356)"/><use href="%23tree" transform="translate(24 86.2644761564129) scale(0.5851238099245542)"/><use href="%23tree" transform="translate(32 86.03603221230077) scale(0.5878113857376379)"/><use href="%23tree" transform="translate(40 85.60094167763555) scale(0.59293009791017)"/><use href="%23tree" transform="translate(48 85.1979762536503) scale(0.5976708676041143)"/><use href="%23tree" transform="translate(56 85.02281586154294) scale(0.5997315780994947)"/><use href="%23tree" transform="translate(64 85.22252821423254) scale(0.5973820210090289)"/><use href="%23tree" transform="translate(72 85.89315637417502) scale(0.5894922779508822)"/><use href="%23tree" transform="translate(80 87.08030991989735) scale(0.5755257656482665)"/><use href="%23tree" transform="translate(88 88.78250229375121) scale(0.5554999730146917)"/><use href="%23tree" transform="translate(96 90.95684467888061) scale(0.5299194743661104)"/><use href="%23tree" transform="translate(104 93.52660130934063) scale(0.49968704341952186)"/><use href="%23tree" transform="translate(112 96.3900368826854) scale(0.46599956608605425)"/><use href="%23tree" transform="translate(120 99.42994644322854) scale(0.43023592419731127)"/><use href="%23tree" transform="translate(128 102.52325266320628) scale(0.3938440863152203)"/><use href="%23tree" transform="translate(136 105.5500839930398) scale(0.3582343059642376)"/><use href="%23tree" transform="translate(144 108.40180708665797) scale(0.3246846225099062)"/><use href="%23tree" transform="translate(152 110.9875740855758) scale(0.29426383428734343)"/><use href="%23tree" transform="translate(160 113.2390543024155) scale(0.2677758317362882)"/><use href="%23tree" transform="translate(168 115.11314410007414) scale(0.24572771646971603)"/><use href="%23tree" transform="translate(176 116.59258116327692) scale(0.2283225745496834)"/><use href="%23tree" transform="translate(184 117.68452245144215) scale(0.21547620645362184)"/><use href="%23tree" transform="translate(192 118.41727153570078) scale(0.20685562899175552)"/><use href="%23tree" transform="translate(200 118.83545384717526) scale(0.20193583709205576)"/><use href="%23tree" transform="translate(208 118.99403149430383) scale(0.20007021771407263)"/><use href="%23tree" transform="translate(216 118.951617753658) scale(0.20056920289814115)"/><use href="%23tree" transform="translate(224 118.76359147300056) scale(0.20278127678822874)"/><use href="%23tree" transform="translate(232 118.47552136043045) scale(0.2061703369361123)"/><use href="%23tree" transform="translate(240 118.1173890257942) scale(0.21038365852006832)"/><use href="%23tree" transform="translate(248 117.69904890919643) scale(0.2153053069506302)"/><use href="%23tree" transform="translate(256 117.20728569433483) scale(0.22109075653723725)"/><use href="%23tree" transform="translate(264 116.60472973435935) scale(0.22817965018400752)"/><use href="%23tree" transform="translate(272 115.83077392574766) scale(0.23728501263826277)"/><use href="%23tree" transform="translate(280 114.80450782015677) scale(0.24935873152756743)"/><use href="%23tree" transform="translate(288 113.42955366328773) scale(0.2655346627848502)"/><use href="%23tree" transform="translate(296 111.60056185798075) scale(0.28705221343552056)"/><use href="%23tree" transform="translate(304 109.21100731853649) scale(0.3151646197819237)"/><use href="%23tree" transform="translate(312 106.16183007895398) scale(0.35103729318877663)"/><use href="%23tree" transform="translate(320 102.37038925992631) scale(0.3956424792949846)"/><use href="%23tree" transform="translate(328 97.77915384736286) scale(0.44965701356043686)"/><use href="%23tree" transform="translate(336 92.36354002346434) scale(0.5133701173710077)"/><use href="%23tree" transform="translate(344 86.1383247334997) scale(0.5866079443117682)"/><use href="%23tree" transform="translate(352 79.16211874132861) scale(0.6686809559843692)"/><use href="%23tree" transform="translate(360 71.53946782440339) scale(0.7583592020658425)"/><use href="%23tree" transform="translate(368 63.42026446361133) scale(0.8538792416045726)"/><use href="%23tree" transform="translate(376 54.99628929211529) scale(0.9529848318574672)"/><use href="%23tree" transform="translate(384 46.494855215289306) scale(1.0530017033495376)"/><use href="%23tree" transform="translate(392 38.169689964801535) scale(1.1509448239435114)"/><use href="%23tree" transform="translate(400 30.289356646570155) scale(1.2436546276874099)"/><use href="%23tree" transform="translate(408 23.123667999365722) scale(1.3279568470662857)"/><use href="%23tree" transform="translate(416 16.928690103186185) scale(1.4008389399625154)"/>%0A<path d="M0 89Q140 117 220 129Q335 92 400 98V145H0"/></g>%0A<path fill="none" stroke="%23496f63" stroke-width="1.5" stroke-linecap="round" d="M140 39q6-3 10 3 3-7 10-7M170 26q4 0 6 4 1-6 6-7M185 46q5-2 9 3 3-6 9-7"/>%0A</svg>%0A';var k=(o,e=18)=>{let t=ze(o);return t.setAttribute("width",e),t.setAttribute("height",e),t.setAttribute("aria-hidden","true"),t},P=(o,e,t,a=!1)=>x`<button
    type="button"
    class="tool"
    title=${e}
    aria-label=${e}
    @click=${t}
    ?disabled=${a}
  >
    ${k(o)}
  </button>`,xa=["Child","Partner","Sibling","Mother","Father"],ha={Parents:"Mother",Children:"Child",Partners:"Partner",Siblings:"Sibling"},ca=o=>A(o).split(/\s+/).filter((e,t,a)=>t===0||t===a.length-1).map(e=>Array.from(e)[0]).join("").toUpperCase(),G=(o,e="")=>x`<span
    class="avatar ${e} c${[...A(o)].reduce((t,a)=>t+a.codePointAt(0),0)%6}"
    >${ca(o)}</span
  >`,Me=o=>o.toLowerCase().trim().replaceAll(/\s+/g," "),Xt=o=>[se(o),o.gramps_id].filter(Boolean).join(" \xB7 "),lt=(o,e,t)=>!["Mother","Father"].includes(t)||!o.links.get(e).up.length||fe(o,e,t).length>0,it=class extends q{static properties={appState:{attribute:!1},active:{type:Boolean},dark:{state:!0},panel:{state:!0},wide:{state:!0},query:{state:!0},d:{state:!0},busy:{state:!0},error:{state:!0},toast:{state:!0},mobile:{state:!0}};static styles=Be`
    ${pe(Gt)}
  `;constructor(){super(),this.mode="Family",this.depth=2,this.history=[],this.pointers=new Map,this.query="",this.panel=!0,this.dark=!1,this.z=1,this.x=0,this.y=0,this.ro=new ResizeObserver(()=>{this.clientWidth&&(this.mobile=this.clientWidth<760,this.fit())}),this.key=e=>{!this.active||this.d||(e.key==="Escape"&&(this.query="",this.wide=!1,this.renderRoot.activeElement?.blur()),e.key==="/"&&!e.metaKey&&!e.ctrlKey&&!["INPUT","TEXTAREA","SELECT"].includes(this.renderRoot.activeElement?.tagName)&&(e.preventDefault(),this.renderRoot.querySelector("input")?.focus()))}}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this.key)}disconnectedCallback(){super.disconnectedCallback(),this.pointers.clear(),this.ro.disconnect(),window.removeEventListener("keydown",this.key),clearTimeout(this.timer),this.ticket=(this.ticket||0)+1}updated(e){if(!this.active){this.pointers.clear();return}this.appState&&(e.has("active")||e.has("appState")&&!e.get("appState"))?this.load():e.has("appState")&&this.g&&!this.chosen&&this.home&&this.home!==this.root&&this.select(this.home,!1),e.has("mobile")&&(this.panel=!this.mobile);let t=this.canvas;t&&t!==this.observed&&(this.ro.disconnect(),this.ro.observe(t),this.observed=t)}get canvas(){return this.renderRoot?.querySelector(".canvas")}get home(){let e=this.appState.settings?.homePerson||this.appState.linkedPerson?.gramps_id;return this.g?.people.find(t=>t.gramps_id===e)?.handle}get canWrite(){let e=this.appState.permissions;return e?.canAdd&&e?.canEdit}async load(e=this.root){let t=this.ticket=(this.ticket||0)+1;this.error="";try{let a=await ft(this.appState);if(t!==this.ticket)return;if(this.g=a,this.root=a.byId.has(e)?e:this.home||a.people[0]?.handle,!this.root){this.error="No people are visible in this tree.";return}this.history=this.history.filter(r=>a.byId.has(r)),this.redraw()}catch(a){this.error=a.message}}select(e,t=!0){e&&(t&&(this.chosen=!0,e!==this.root&&this.history.push(this.root)),this.root=e,this.query="",this.mobile&&(this.panel=!1),this.redraw())}redraw(){this.chart=Nt(this.g,this.root,this.mode,this.depth),this.requestUpdate(),this.updateComplete.then(()=>this.fit())}fit(e=!1){let t=this.canvas,a=this.chart;if(!t?.clientWidth||!a)return;this.z=Math.min(1.14,(t.clientWidth-42)/(a.right-a.left),Math.max(100,t.clientHeight-155)/(a.bottom-a.top));let r=a.nodes[0],s=!e&&this.z<.74;s&&(this.z=.84),this.x=t.clientWidth/2-this.z*(s?r.x:(a.left+a.right)/2);let f=(a.bottom-a.top)*this.z>t.clientHeight-155;this.y=t.clientHeight/2-this.z*(s&&f?r.y:(a.top+a.bottom)/2),this.position()}position(){let e=this.renderRoot.querySelector(".world");e&&(e.style.transform="translate("+this.x+"px,"+this.y+"px) scale("+this.z+")",this.renderRoot.querySelector(".percent").textContent=Math.round(this.z*100)+"%")}zoom(e,t=this.canvas.clientWidth/2,a=this.canvas.clientHeight/2){let r=Math.min(2.5,Math.max(.08,this.z*e));this.x=t-(t-this.x)*r/this.z,this.y=a-(a-this.y)*r/this.z,this.z=r,this.position()}wheel(e){if(e.target.closest(".floating"))return;e.preventDefault();let t=this.canvas.getBoundingClientRect();this.zoom(Math.exp(-e.deltaY*(e.ctrlKey?.01:.002)),e.clientX-t.left,e.clientY-t.top)}start(e){if(e.button!==0||e.target.closest(".floating"))return;let t=e.pointerType==="touch";if(!(!t&&e.target.closest("button"))&&(this.query="",this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY}),!t||this.pointers.size>1||!e.target.closest("button")))for(let a of this.pointers.keys())this.canvas.setPointerCapture(a)}move(e){let t=this.pointers.get(e.pointerId);if(!t)return;let a=e.clientX-t.x,r=e.clientY-t.y;if(!this.canvas.hasPointerCapture(e.pointerId)){if(Math.hypot(a,r)<6)return;this.canvas.setPointerCapture(e.pointerId)}let[s,f]=this.pointers.values(),i=f&&Math.hypot(s.x-f.x,s.y-f.y);if(t.x=e.clientX,t.y=e.clientY,!f){this.x+=a,this.y+=r,this.position();return}if(t!==s&&t!==f)return;this.x+=a/2,this.y+=r/2;let l=this.canvas.getBoundingClientRect(),u=Math.hypot(s.x-f.x,s.y-f.y);this.zoom(Math.max(8,u)/Math.max(8,i),(s.x+f.x)/2-l.left,(s.y+f.y)/2-l.top)}end(e){e.type==="lostpointercapture"&&e.target!==this.canvas||this.pointers.delete(e.pointerId)}results(e,t){let a=Me(e);return this.g.people.filter(r=>r.handle!==t&&Me(A(r)+" "+r.gramps_id).includes(a)).slice(0,8)}matches(e,t,a){let r=this.results(e,a);return x`<div class="matches">
      ${r.length?r.map(s=>x`<button type="button" @click=${()=>t(s.handle)}>
                ${G(s)}<span>${A(s)}<small>${Xt(s)}</small></span>
              </button>`):x`<small>No matching people</small>`}
    </div>`}header(){return x`<header>
      <div class="brand">${k(ot,29)}Kinship</div>
      <div
        class="search"
        @focusout=${e=>{e.currentTarget.contains(e.relatedTarget)||(this.query="")}}
      >
        ${k(at,17)}<input
          type="search"
          placeholder="Find a person"
          aria-label="Find a person"
          .value=${this.query}
          @input=${e=>this.query=e.target.value}
          @keydown=${e=>{e.key==="Enter"&&this.select(this.results(this.query)[0]?.handle)}}
        /><kbd>/</kbd>
        ${this.query?this.matches(this.query,e=>this.select(e)):h}
      </div>
      <div class="right">
        ${P($e,"Find relationship path",()=>this.showPath())}
        ${P(this.dark?rt:Ze,"Switch theme",()=>this.dark=!this.dark)}
        ${P(this.wide?Je:Ke,"Expand or restore",()=>this.wide=!this.wide)}
        ${P(Ye,"Toggle profile",()=>this.panel=!this.panel)}
        ${this.canWrite?x`<button
              class="primary add"
              aria-label="Add relative"
              @click=${()=>this.open(this.root)}
            >
              ${k(j)}<span>Add relative</span>
            </button>`:h}
      </div>
    </header>`}card(e){let t=this.g.byId.get(e.h),a=e.h===this.root;return x`<div
      class="node ${a?"focus":""}"
      style="left:${e.x-Pe/2}px;top:${e.y-N/2}px"
    >
      <button
        class="person"
        title=${[A(t),Xt(t),e.role].join(" \xB7 ")}
        @click=${()=>{a?this.panel=!0:this.select(e.h)}}
      >
        ${G(t)}<span
          ><b>${A(t)}</b><small>${se(t)||e.role}</small></span
        >
      </button>
      ${this.canWrite?x`<button
            class="quick"
            aria-label="Add relative to ${A(t)}"
            title="Add relative to ${A(t)}"
            @click=${()=>this.open(e.h)}
          >
            ${k(j,16)}
          </button>`:h}
    </div>`}tree(){let e=this.chart;return x`<section
      aria-label="Relationship tree"
      class="canvas"
      @wheel=${this.wheel}
      @pointerdown=${this.start}
      @pointermove=${this.move}
      @pointerup=${this.end}
      @pointercancel=${this.end}
      @lostpointercapture=${this.end}
    >
      <div class="world">
        <svg width="1" height="1" class="lines">
          ${e.edges.map(t=>kt`<path d=${t}/>`)}
        </svg>
        ${e.couples.map(t=>x`<div
              class="heart"
              title=${t.married?"Married":"Family"}
              style="left:${t.x}px;top:${t.y}px"
            >
              ${k(t.married?Xe:Ae,14)}
            </div>`)}
        ${Ut(e.nodes,t=>t.h,t=>this.card(t))}
      </div>
      <div class="floating modes">
        ${[["Family",st],["Ancestors",We],["Descendants",$e]].map(([t,a])=>x`<button
              aria-pressed=${this.mode===t}
              @click=${()=>{this.mode=t,this.redraw()}}
            >
              ${k(a,16)}${t}
            </button>`)}
        <label
          ><select
            aria-label="Generation depth"
            .value=${String(this.depth)}
            @change=${t=>{this.depth=Number(t.target.value),this.redraw()}}
          >
            ${[1,2,3,4,5].map(t=>x`<option value=${t} ?selected=${this.depth===t}>
                  ${t} gen
                </option>`)}</select
          >${k(Ge,14)}</label
        >
      </div>
      <div class="floating nav">
        ${P(Ie,"Previous person",()=>this.select(this.history.pop(),!1),!this.history.length)}${P(ye,"Home person",()=>this.select(this.home),!this.home)}${P(et,"Refresh tree",()=>this.load())}
      </div>
      <div class="floating zoom">
        ${P(Qe,"Zoom out",()=>this.zoom(.82))}<button
          class="percent"
          title="Actual size"
          @click=${()=>this.zoom(1/this.z)}
        >
          100%</button
        >${P(j,"Zoom in",()=>this.zoom(1.22))}${P(tt,"Fit tree",()=>this.fit(!0))}
      </div>
      <span class="count"
        >${e.nodes.length} of ${this.g.people.length} people</span
      >
    </section>`}profile(){let e=this.g.byId.get(this.root),t=e.profile.birth||{},a=e.profile.death||{};return x`<aside>
      <div class="scroll">
        <div class="cover">
          <img src=${Wt} alt="" />${P(K,"Close profile",()=>this.panel=!1)}
        </div>
        <div class="bio">
          ${G(e,"big")}
          <h2>${A(e)}</h2>
          <div class="meta">
            ${[e.gramps_id,["Female","Male"][e.gender]].filter(Boolean).join("  \xB7  ")}
          </div>
          ${t.date||a.date?x`<p>
                ${k(Ne,15)}${[t.date,a.date].filter(Boolean).join(" \u2013 ")||""}${t.date?"":" (death)"}
              </p>`:h}
          ${t.place?x`<p>${k(je,15)}${t.place}</p>`:h}
        </div>
        ${Object.entries(this.g.relatives(this.root)).map(([r,s])=>x` <section class="group">
              <h3>
                ${r} <small>${s.length}</small>${this.canWrite&&(r!=="Parents"||["Mother","Father"].some(f=>lt(this.g,this.root,f)))?P(j,"Add "+r.toLowerCase(),()=>this.open(this.root,ha[r])):h}
              </h3>
              ${s.length?s.map(f=>{let i=this.g.byId.get(f);return x`<button
                      class="row"
                      @click=${()=>this.select(f)}
                    >
                      ${G(i)}<span>${A(i)}${se(i)?x`<small>${se(i)}</small>`:h}</span>${k(Se,15)}
                    </button>`}):x`<small>None recorded</small>`}
            </section>`)}
      </div>
      <footer>
        <button
          @click=${()=>this.dispatchEvent(new CustomEvent("nav",{detail:{path:"person/"+e.gramps_id},bubbles:!0,composed:!0}))}
        >
          Open full profile ${k(Ve,16)}
        </button>
      </footer>
    </aside>`}showPath(){this.d={path:!0,search:""},this.updateComplete.then(()=>this.renderRoot.querySelector("dialog")?.showModal())}pathDialog(){let e=this.d.existing,t=e&&zt(this.g,this.root,e);return x`<dialog
      aria-label="Find relationship path"
      @cancel=${()=>this.dismiss()}
    >
      <div class="title">
        <h2>Relationship path</h2>
        ${P(K,"Close path",()=>this.dismiss())}
      </div>
      <label
        >From ${A(this.g.byId.get(this.root))} to
        <input
          autofocus
          type="search"
          placeholder="Name or Gramps ID"
          .value=${this.d.search}
          @input=${a=>this.patch({search:a.target.value,existing:""})}
        />
      </label>
      ${e?t.length?x`<div class="route">
              ${t.map(({h:a,role:r})=>{let s=this.g.byId.get(a);return x`<button
                  class="row"
                  @click=${()=>{this.dismiss(),this.select(a)}}
                >
                  ${G(s)}<span
                    ><small>${r} · ${s.gramps_id}</small>${A(s)}</span
                  >${k(Se,16)}
                </button>`})}
            </div>`:x`<p>No connection found in the visible records.</p>`:this.matches(this.d.search,a=>this.patch({existing:a,search:A(this.g.byId.get(a))}),this.root)}
    </dialog>`}open(e,t="Child"){this.canWrite&&(this.d={h:e,given:"",surname:"",gender:2,search:"",existing:"",link:!1},this.role(lt(this.g,e,t)?t:"Father"),this.updateComplete.then(()=>this.renderRoot.querySelector("dialog")?.showModal()))}role(e){let t=fe(this.g,this.d.h,e);this.patch({role:e,family:t.length===1?t[0].handle:t.length?"?":"",gender:e==="Father"?1:e==="Mother"?0:2})}patch(e){this.d={...this.d,warning:"",allow:!1,...e}}dismiss(){this.busy||(this.renderRoot.querySelector("dialog")?.close(),this.d=null)}async submit(e){if(e.preventDefault(),this.busy||!this.canWrite)return;let t=this.d;this.busy=!0;try{let a=await It(this.appState,this.g,t.h,t);this.busy=!1,this.dismiss(),this.mode="Family",this.chosen=!0,this.root!==t.h&&this.history.push(this.root),await this.load(t.h),this.toast={id:a,text:(this.g.byId.has(a)?A(this.g.byId.get(a)):"Relative")+" "+(t.link?"linked":"added")},clearTimeout(this.timer),this.timer=setTimeout(()=>this.toast=null,6e3)}catch(a){a.created?(await this.load(),this.patch({link:!0,existing:a.created,warning:"Person created. Check the family and retry linking. "+a.message})):this.patch({warning:a.message})}finally{this.busy=!1}}dialog(){if(this.d.path)return this.pathDialog();let e=this.d,t=this.g,a=t.byId.get(e.h),r=fe(t,e.h,e.role),s=!e.link&&e.given.trim()&&t.people.find(l=>Me(A(l))===Me(e.given+" "+e.surname)),f=t.byId.get(e.existing),i=(e.link?!!f:!!e.given.trim())&&e.family!=="?"&&(!s||e.allow);return x`<dialog
      aria-labelledby="addTitle"
      @cancel=${l=>{l.preventDefault(),this.dismiss()}}
    >
      <form @submit=${this.submit}>
        <fieldset ?disabled=${this.busy}>
          <div class="title">
            <h2 id="addTitle">Add a relative</h2>
            ${P(K,"Close",()=>this.dismiss())}
          </div>
          <div class="target">
            ${G(a)}${A(a)}<small>${a.gramps_id}</small>
          </div>
          <label>Relationship to ${a.profile.name_given||A(a)}</label>
          <div class="roles">
            ${xa.map(l=>x`<button
                  type="button"
                  aria-pressed=${l===e.role}
                  ?disabled=${!lt(t,e.h,l)}
                  @click=${()=>this.role(l)}
                >
                  ${l}
                </button>`)}
          </div>
          ${r.length?x`<label
                >Family<select
                  @change=${l=>this.patch({family:l.target.value})}
                >
                  ${r.length>1?x`<option
                        value="?"
                        ?selected=${e.family==="?"}
                        disabled
                      >
                        Choose a family
                      </option>`:h}
                  ${r.map(l=>x`<option
                        value=${l.handle}
                        ?selected=${e.family===l.handle}
                      >
                        ${R(l).map(u=>A(t.byId.get(u))).join(" & ")||"Parents unknown"}
                        · ${l.gramps_id} · ${D(l).length} children
                      </option>`)}
                  ${["Child","Partner"].includes(e.role)?x`<option value="" ?selected=${!e.family}>
                        Start a separate family
                      </option>`:h}
                </select></label
              >`:h}
          <div class="tabs">
            ${[!1,!0].map(l=>x`<button
                  type="button"
                  aria-pressed=${e.link===l}
                  @click=${()=>this.patch({link:l,existing:""})}
                >
                  ${k(l?Ae:ke,16)}${l?"Link existing":"New person"}
                </button>`)}
          </div>
          ${e.link?f?x`<div class="target">
                  ${G(f)}${A(f)}
                  <small>${f.gramps_id}</small>${P(K,"Clear person",()=>this.patch({existing:""}))}
                </div>`:x`<label
                    >Find a relative<input
                      placeholder="Name or Gramps ID"
                      .value=${e.search}
                      @input=${l=>this.patch({search:l.target.value})} /></label
                  >${this.matches(e.search,l=>this.patch({existing:l}),e.h)}`:x`<div class="pair">
                  <label
                    >Given name<input
                      required
                      autocomplete="off"
                      .value=${e.given}
                      @input=${l=>this.patch({given:l.target.value})} /></label
                  ><label
                    >Surname<input
                      autocomplete="off"
                      .value=${e.surname}
                      @input=${l=>this.patch({surname:l.target.value})}
                  /></label>
                </div>
                <label
                  >Gender<select
                    @change=${l=>this.patch({gender:Number(l.target.value)})}
                  >
                    ${["Female","Male","Unknown"].map((l,u)=>x`<option value=${u} ?selected=${u===e.gender}>
                          ${l}
                        </option>`)}
                  </select></label
                >
                ${s?x`<div class="warning">
                      ${A(s)} (${s.gramps_id}) already exists.
                      <button
                        type="button"
                        @click=${()=>this.patch({link:!0,existing:s.handle})}
                      >
                        Use existing</button
                      ><label
                        ><input
                          type="checkbox"
                          .checked=${!!e.allow}
                          @change=${l=>this.patch({allow:l.target.checked})}
                        />
                        This is a different person</label
                      >
                    </div>`:h}`}
          ${e.role==="Partner"?x`<label
                ><input
                  type="checkbox"
                  .checked=${!!e.married}
                  @change=${l=>this.patch({married:l.target.checked})}
                />
                Record this couple as married</label
              >`:h}
          ${e.warning?x`<p role="alert" class="warning">${e.warning}</p>`:h}
          <div class="actions">
            <button type="button" @click=${()=>this.dismiss()}>Cancel</button
            ><button class="primary" ?disabled=${!i}>
              ${k(we)}${this.busy?"Saving\u2026":(e.link?"Link ":"Add ")+e.role.toLowerCase()}
            </button>
          </div>
        </fieldset>
      </form>
    </dialog>`}render(){return this.active?this.error?x`<div class="status">
        ${this.error}<button @click=${()=>this.load()}>Retry</button>
      </div>`:this.chart?x`<main
      class="${this.dark?"dark":""} ${this.wide?"wide":""}"
    >
      ${this.header()}
      <div class="workspace">
        ${this.tree()}${this.panel?this.profile():h}
      </div>
      ${this.d?this.dialog():h}
      ${this.toast?x`<div class="toast" role="status">
            ${k(we)}${this.toast.text}<button
              @click=${()=>{this.select(this.toast.id),this.toast=null}}
            >
              View
            </button>
          </div>`:h}
    </main>`:x`<div class="status">Opening your tree…</div>`:h}};async function Do(o){await o.ready(),customElements.get("kinship-tree")||customElements.define("kinship-tree",it),o.registerView({name:"tree",tag:"kinship-tree",title:"Kinship",icon:"M10 3h4v5h-1v3h7v5h2v5h-6v-5h2v-3h-5v3h2v5H9v-5h2v-3H6v3h2v5H2v-5h2v-5h7V8H9V3z"})}export{Do as register};
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/lit-html.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-element/lit-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directive.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directive-helpers.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/repeat.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lucide/dist/esm/createElement.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide/dist/esm/defaultAttributes.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide/dist/esm/icons/arrow-left.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide/dist/esm/icons/arrow-up-right.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide/dist/esm/icons/calendar-days.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide/dist/esm/icons/check.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide/dist/esm/icons/chevron-down.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide/dist/esm/icons/chevron-right.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide/dist/esm/icons/git-fork.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide/dist/esm/icons/heart.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide/dist/esm/icons/house.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide/dist/esm/icons/link.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide/dist/esm/icons/map-pin.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide/dist/esm/icons/maximize.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide/dist/esm/icons/minimize.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide/dist/esm/icons/minus.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide/dist/esm/icons/moon.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide/dist/esm/icons/network.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide/dist/esm/icons/panel-right.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide/dist/esm/icons/plus.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide/dist/esm/icons/refresh-cw.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide/dist/esm/icons/scan.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide/dist/esm/icons/search.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide/dist/esm/icons/sun.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide/dist/esm/icons/tree-deciduous.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide/dist/esm/icons/user-round-plus.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide/dist/esm/icons/users.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide/dist/esm/icons/x.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide/dist/esm/lucide.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
