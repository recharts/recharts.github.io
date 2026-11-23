import{R as t}from"./iframe-BO6O6sZk.js";import{R as p}from"./zIndexSlice-CVcmV3-E.js";import{C as m}from"./ComposedChart-Cp18OPG9.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-Ce2MFT3M.js";import"./preload-helper-Dp1pzeXC.js";import"./get-cF5BDHN6.js";import"./resolveDefaultProps-BSr81uek.js";import"./throttle-a3VkGhpx.js";import"./index-on0M6y6X.js";import"./index-DifHukoB.js";import"./RechartsWrapper-zUi1ikXA.js";import"./axisSelectors-qY5koq6f.js";import"./polarAxisSelectors-5PYFKNte.js";import"./PolarUtils-CTnnDHZv.js";import"./d3-scale-2-KWhSoq.js";import"./index-B4hQ0U-h.js";import"./index-BF4EeKPN.js";import"./renderedTicksSlice-DNricqFt.js";import"./index-CllfbDv6.js";import"./fillDefinitions-ml6lPga7.js";import"./CartesianChart-fj_v6Uh6.js";import"./chartDataContext-lPd38dNN.js";import"./CategoricalChart-DzkvdHSc.js";import"./getRadiusAndStrokeWidthFromDot-yqTNcmC_.js";import"./Layer-7UHDwfK4.js";import"./dataEntryStyles-tjNodgTb.js";import"./Label-DgifJ2Nm.js";import"./Text-Cf-DbVAt.js";import"./ZIndexLayer-NdVqMjVN.js";import"./ActivePoints-BSNRkSeN.js";import"./Dot-BvkbyvGt.js";import"./types-BBg4b2F_.js";import"./activeStyles-DgrMaW3y.js";import"./useAnimationId-BQldyMj5.js";import"./Symbols-_bKnk4gj.js";import"./symbol-CIuUEvif.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CBqnVzfH.js";import"./ActiveShapeUtils-CjTYsmT9.js";import"./Curve-CynkUnSd.js";import"./step-BpAeqwLo.js";import"./useEffectiveDataKey-CAuwlNwp.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
