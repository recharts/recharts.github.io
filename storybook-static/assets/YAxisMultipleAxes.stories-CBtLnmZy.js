import{R as t}from"./iframe-BgD0biHC.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-hRF5PdAg.js";import{R as l}from"./zIndexSlice-BettTads.js";import{C as x}from"./ComposedChart-DpnswGVg.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DEmn0pzH.js";import{L as a}from"./Line-Dt6CrA7e.js";import{X as c}from"./XAxis-C0r0k9hP.js";import{T as g}from"./Tooltip-BotKx58W.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DcSrI8CX.js";import"./get-CjriyByo.js";import"./Label-Bu1i19_C.js";import"./Text-8PCdTBA4.js";import"./ZIndexLayer-DdTBldD4.js";import"./index-Bl0jPA8i.js";import"./index-DuiOVJoV.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C7FtG6UM.js";import"./redux-toolkit.esm-CSS5ud6E.js";import"./axisSelectors-CtCD2lOa.js";import"./diverging-CYZ0mrBK.js";import"./CartesianAxis-CwOerQ1p.js";import"./Layer-Cz3kdabl.js";import"./types-CBCzF0VQ.js";import"./getClassNameFromUnknown-vPJFmTf3.js";import"./renderedTicksSlice-19BwiKKK.js";import"./index--TQx7Nd3.js";import"./index-CndEHob8.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-BW6q89nS.js";import"./index-CY1xdi5s.js";import"./fillDefinitions-7G4N8qkT.js";import"./CartesianChart-CFqr7SE_.js";import"./chartDataContext-DU9Ud_X3.js";import"./CategoricalChart-pPElGxeP.js";import"./dataEntryStyles-mkjJcSy3.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BoveW5nT.js";import"./useAnimationId-C-wiln12.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-GvSpNpQ-.js";import"./tooltipContext-ByCVBgu4.js";import"./ErrorBarContext-B1QSLP7Q.js";import"./activeStyles-ofCSQWfI.js";import"./SetGraphicalItem-5ojDuFfo.js";import"./getZIndexFromUnknown-CcOlNRpt.js";import"./useEffectiveDataKey-Caw955Ie.js";import"./omit-DUpVytpk.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-DlcVS9WU.js";import"./Curve-BrhVhlZK.js";import"./step-CPGW8mP7.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DqwdTWVB.js";import"./Dot-DhdI43N1.js";import"./Symbols-CCgZ9KIo.js";import"./symbol-BctooTqv.js";import"./getUniqPayload-Bh8niDeJ.js";import"./uniqBy-DCSufb1x.js";import"./iteratee-CvME9V76.js";import"./Cross-BZeQR4iw.js";import"./Sector-CNck4wW4.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Lt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <article style={{
      display: 'flex',
      flexDirection: 'column'
    }}>
        <div style={{
        width: '100%'
      }}>
          <ResponsiveContainer width="100%" height={500}>
            <ComposedChart data={pageData}>
              <Bar dataKey="pv" fill="red" yAxisId="right" />
              <Bar dataKey="uv" fill="red" yAxisId="right-mirror" />
              <Line dataKey="amt" fill="green" yAxisId="left" />
              <Line dataKey="amt" fill="green" yAxisId="left-mirror" />

              <XAxis padding={{
              left: 50,
              right: 50
            }} dataKey="name" scale="band" />
              <YAxis {...args} yAxisId="left" orientation="left" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="left-mirror" orientation="left" mirror tickCount={8} />
              <YAxis {...args} yAxisId="right" orientation="right" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="right-mirror" orientation="right" mirror tickCount={20} />

              <Tooltip />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <h4>
          {\`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element\`}
        </h4>
      </article>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Lt as __namedExportsOrder,Rt as default};
