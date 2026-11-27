import{R as t}from"./iframe-DU0wimxA.js";import{R as p}from"./zIndexSlice-DcGobFb9.js";import{C as m}from"./ComposedChart-DNUOWSz2.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-DA4jxDUo.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DYrBYa5y.js";import"./get-CjriyByo.js";import"./throttle-BHSuhKdQ.js";import"./index-BcBKUfYe.js";import"./index-DS40BHHR.js";import"./RechartsWrapper-BJjkSfD3.js";import"./axisSelectors-CMR3euqR.js";import"./polarAxisSelectors-DZC9GHZo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-UMsQDkLW.js";import"./index-BnOYol9-.js";import"./index-JVc_uasj.js";import"./renderedTicksSlice-C5g3JKEJ.js";import"./index-CJXdMi0A.js";import"./fillDefinitions-CFMSlaX4.js";import"./CartesianChart-kf2kG14P.js";import"./chartDataContext-CJLR_SBT.js";import"./CategoricalChart-BQU7QnrK.js";import"./getRadiusAndStrokeWidthFromDot-w0OEs1_n.js";import"./Layer-BkQbHrP5.js";import"./dataEntryStyles-_GdMy3Uj.js";import"./Label-ycfT8cG6.js";import"./Text-ZFsod_33.js";import"./ZIndexLayer-Y39bK-du.js";import"./ActivePoints-BHvMU7Hk.js";import"./Dot-BUX9ZzPc.js";import"./types-DJWktfUe.js";import"./activeStyles-W9LY4R32.js";import"./useAnimationId-D946wJxJ.js";import"./Symbols-ocvoXSXL.js";import"./symbol-Dg_9EhD2.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DpE5X96E.js";import"./ActiveShapeUtils-BIuH-Vv9.js";import"./Curve-I_v8OYtE.js";import"./step-CaFeKSM8.js";import"./useEffectiveDataKey-B2rKE6IT.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={surfaceHeight}>
        <ComposedChart width={surfaceWidth} height={surfaceHeight} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={coordinateWithValueData}>
          <defs>
            <pattern id="left" width="12" height="4" patternUnits="userSpaceOnUse">
              <rect width="4" height="4" fill="#8884d8" />
            </pattern>
            <pattern id="right" width="8" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="4" height="4" fill="#82ca9d" />
            </pattern>
          </defs>
          <Area type="monotone" dataKey="x" stroke="#8884d8" fillOpacity={1} fill="url(#left)" />
          <Area type="monotone" dataKey="y" stroke="#82ca9d" fillOpacity={1} fill="url(#right)" />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(n=(a=e.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};export{e as FillPattern,et as __namedExportsOrder,tt as default};
