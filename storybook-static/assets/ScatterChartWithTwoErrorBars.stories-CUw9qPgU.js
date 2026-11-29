import{R as r}from"./iframe-BgD0biHC.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-BpaDSsyX.js";import{S as p}from"./ScatterChart-CZI2NK_u.js";import{C as d}from"./CartesianGrid-OOSg3w2a.js";import{X as c}from"./XAxis-C0r0k9hP.js";import{Y as y}from"./YAxis-hRF5PdAg.js";import{S as h}from"./Scatter-6P4iG1rE.js";import{E as e}from"./ErrorBar-Dw9ychZI.js";import{T as u}from"./Tooltip-BotKx58W.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BW6q89nS.js";import"./zIndexSlice-BettTads.js";import"./resolveDefaultProps-DcSrI8CX.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-CSS5ud6E.js";import"./index-Bl0jPA8i.js";import"./index-DuiOVJoV.js";import"./axisSelectors-CtCD2lOa.js";import"./polarAxisSelectors-C7FtG6UM.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CYZ0mrBK.js";import"./index--TQx7Nd3.js";import"./index-CndEHob8.js";import"./renderedTicksSlice-19BwiKKK.js";import"./index-CY1xdi5s.js";import"./fillDefinitions-7G4N8qkT.js";import"./CartesianChart-CFqr7SE_.js";import"./chartDataContext-DU9Ud_X3.js";import"./CategoricalChart-pPElGxeP.js";import"./CartesianAxis-CwOerQ1p.js";import"./Layer-Cz3kdabl.js";import"./Text-8PCdTBA4.js";import"./ZIndexLayer-DdTBldD4.js";import"./Label-Bu1i19_C.js";import"./types-CBCzF0VQ.js";import"./getClassNameFromUnknown-vPJFmTf3.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-mkjJcSy3.js";import"./activeStyles-ofCSQWfI.js";import"./useAnimationId-C-wiln12.js";import"./Curve-BrhVhlZK.js";import"./step-CPGW8mP7.js";import"./path-BBMZd4YL.js";import"./tooltipContext-ByCVBgu4.js";import"./Symbols-CCgZ9KIo.js";import"./symbol-BctooTqv.js";import"./ActiveShapeUtils-GvSpNpQ-.js";import"./ErrorBarContext-B1QSLP7Q.js";import"./SetGraphicalItem-5ojDuFfo.js";import"./useEffectiveDataKey-Caw955Ie.js";import"./CSSTransitionAnimate-AIhc3H7J.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Bh8niDeJ.js";import"./uniqBy-DCSufb1x.js";import"./iteratee-CvME9V76.js";import"./isArguments-yB-y1yaH.js";import"./Cross-BZeQR4iw.js";import"./Rectangle-BoveW5nT.js";import"./Sector-CNck4wW4.js";const Yr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Ar=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
