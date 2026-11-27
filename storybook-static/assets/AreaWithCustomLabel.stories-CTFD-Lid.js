import{R as r}from"./iframe-DU0wimxA.js";import{R as c}from"./zIndexSlice-DcGobFb9.js";import{C as d}from"./ComposedChart-DNUOWSz2.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-DA4jxDUo.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DYrBYa5y.js";import"./get-CjriyByo.js";import"./throttle-BHSuhKdQ.js";import"./index-BcBKUfYe.js";import"./index-DS40BHHR.js";import"./RechartsWrapper-BJjkSfD3.js";import"./axisSelectors-CMR3euqR.js";import"./polarAxisSelectors-DZC9GHZo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-UMsQDkLW.js";import"./index-BnOYol9-.js";import"./index-JVc_uasj.js";import"./renderedTicksSlice-C5g3JKEJ.js";import"./index-CJXdMi0A.js";import"./fillDefinitions-CFMSlaX4.js";import"./CartesianChart-kf2kG14P.js";import"./chartDataContext-CJLR_SBT.js";import"./CategoricalChart-BQU7QnrK.js";import"./getRadiusAndStrokeWidthFromDot-w0OEs1_n.js";import"./Layer-BkQbHrP5.js";import"./dataEntryStyles-_GdMy3Uj.js";import"./Label-ycfT8cG6.js";import"./Text-ZFsod_33.js";import"./ZIndexLayer-Y39bK-du.js";import"./ActivePoints-BHvMU7Hk.js";import"./Dot-BUX9ZzPc.js";import"./types-DJWktfUe.js";import"./activeStyles-W9LY4R32.js";import"./useAnimationId-D946wJxJ.js";import"./Symbols-ocvoXSXL.js";import"./symbol-Dg_9EhD2.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DpE5X96E.js";import"./ActiveShapeUtils-BIuH-Vv9.js";import"./Curve-I_v8OYtE.js";import"./step-CaFeKSM8.js";import"./useEffectiveDataKey-B2rKE6IT.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={surfaceHeight}>
        <ComposedChart width={surfaceWidth} height={surfaceHeight} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={coordinateWithValueData}>
          <Area dataKey="y" isAnimationActive={false} label={renderLabel} />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as CustomizedLabel,mt as __namedExportsOrder,at as default};
