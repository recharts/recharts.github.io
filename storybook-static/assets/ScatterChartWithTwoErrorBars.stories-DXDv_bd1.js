import{R as r}from"./iframe-BO6O6sZk.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-BpaDSsyX.js";import{S as p}from"./ScatterChart-BDMF25I4.js";import{C as d}from"./CartesianGrid-C_bg9Pve.js";import{X as c}from"./XAxis-Bb4eW7s4.js";import{Y as y}from"./YAxis-dglb-918.js";import{S as h}from"./Scatter-CNYvzeV5.js";import{E as e}from"./ErrorBar-3Jof1SvW.js";import{T as u}from"./Tooltip-B-2ybjlj.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-zUi1ikXA.js";import"./zIndexSlice-CVcmV3-E.js";import"./get-cF5BDHN6.js";import"./resolveDefaultProps-BSr81uek.js";import"./throttle-a3VkGhpx.js";import"./index-on0M6y6X.js";import"./index-DifHukoB.js";import"./axisSelectors-qY5koq6f.js";import"./polarAxisSelectors-5PYFKNte.js";import"./PolarUtils-CTnnDHZv.js";import"./d3-scale-2-KWhSoq.js";import"./index-B4hQ0U-h.js";import"./index-BF4EeKPN.js";import"./renderedTicksSlice-DNricqFt.js";import"./index-CllfbDv6.js";import"./fillDefinitions-ml6lPga7.js";import"./CartesianChart-fj_v6Uh6.js";import"./chartDataContext-lPd38dNN.js";import"./CategoricalChart-DzkvdHSc.js";import"./CartesianAxis--_S_iVEr.js";import"./Layer-7UHDwfK4.js";import"./Text-Cf-DbVAt.js";import"./ZIndexLayer-NdVqMjVN.js";import"./Label-DgifJ2Nm.js";import"./types-BBg4b2F_.js";import"./getClassNameFromUnknown-vPJFmTf3.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-tjNodgTb.js";import"./activeStyles-DgrMaW3y.js";import"./useAnimationId-BQldyMj5.js";import"./Curve-CynkUnSd.js";import"./step-BpAeqwLo.js";import"./path-BBMZd4YL.js";import"./tooltipContext-DlLkZY81.js";import"./Symbols-_bKnk4gj.js";import"./symbol-CIuUEvif.js";import"./ActiveShapeUtils-CjTYsmT9.js";import"./ErrorBarContext-DmNWkscg.js";import"./SetGraphicalItem-CBqnVzfH.js";import"./useEffectiveDataKey-CAuwlNwp.js";import"./CSSTransitionAnimate-NSid_hvP.js";import"./util-Dxo8gN5i.js";import"./useElementOffset-CuD3sFMN.js";import"./uniqBy-DSVEfZ6V.js";import"./iteratee-aytwivs_.js";import"./isArguments-yB-y1yaH.js";import"./Cross-DXJRI7vn.js";import"./Rectangle-IYs4JXcw.js";import"./Sector-Bm7umvX1.js";const Yr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Ar=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: (args: Args) => {
    const data = [{
      x: 100,
      y: 200,
      errorY: 30,
      errorX: 30
    }, {
      x: 120,
      y: 100,
      errorY: [500, 30],
      errorX: [200, 30]
    }, {
      x: 170,
      y: 300,
      errorY: [10, 20],
      errorX: 20
    }, {
      x: 140,
      y: 250,
      errorY: 30,
      errorX: 20
    }, {
      x: 150,
      y: 400,
      errorY: [20, 300],
      errorX: 30
    }, {
      x: 110,
      y: 280,
      errorY: 40,
      errorX: 40
    }];
    return <ScatterChart width={400} height={400} margin={{
      top: 20,
      right: 20,
      bottom: 20,
      left: 20
    }} layout={args.layout}>
        <CartesianGrid />
        <XAxis type="number" dataKey="x" name="stature" unit="cm" allowDataOverflow={args.allowDataOverflow} />
        <YAxis type="number" dataKey="y" name="weight" unit="kg" allowDataOverflow={args.allowDataOverflow} />
        <Scatter name="A school" data={data} fill="blue">
          {/* This ErrorBar does render, but it does not extend the domain of XAxis unfortunately */}
          <ErrorBar dataKey="errorX" width={2} strokeWidth={3} stroke="green" direction="x" />
          <ErrorBar dataKey="errorY" width={4} strokeWidth={2} stroke="red" direction="y" />
        </Scatter>
        <Tooltip cursor={{
        strokeDasharray: '3 3'
      }} />
      </ScatterChart>;
  },
  args: getStoryArgsFromArgsTypesObject(ScatterChartArgs),
  parameters: {
    controls: {
      include: ['layout', 'allowDataOverflow']
    }
  }
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};export{t as WithErrorBarsAndExtendedDomain,Ar as __namedExportsOrder,Yr as default};
