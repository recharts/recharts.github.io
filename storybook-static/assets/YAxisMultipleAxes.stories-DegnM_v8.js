import{R as t}from"./iframe-BO6O6sZk.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-dglb-918.js";import{R as l}from"./zIndexSlice-CVcmV3-E.js";import{C as x}from"./ComposedChart-Cp18OPG9.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-B-C85OoX.js";import{L as a}from"./Line-BWKlvkpB.js";import{X as c}from"./XAxis-Bb4eW7s4.js";import{T as g}from"./Tooltip-B-2ybjlj.js";import"./preload-helper-Dp1pzeXC.js";import"./get-cF5BDHN6.js";import"./Label-DgifJ2Nm.js";import"./Text-Cf-DbVAt.js";import"./resolveDefaultProps-BSr81uek.js";import"./ZIndexLayer-NdVqMjVN.js";import"./index-on0M6y6X.js";import"./index-DifHukoB.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-5PYFKNte.js";import"./throttle-a3VkGhpx.js";import"./axisSelectors-qY5koq6f.js";import"./d3-scale-2-KWhSoq.js";import"./CartesianAxis--_S_iVEr.js";import"./Layer-7UHDwfK4.js";import"./types-BBg4b2F_.js";import"./getClassNameFromUnknown-vPJFmTf3.js";import"./renderedTicksSlice-DNricqFt.js";import"./index-B4hQ0U-h.js";import"./index-BF4EeKPN.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-zUi1ikXA.js";import"./index-CllfbDv6.js";import"./fillDefinitions-ml6lPga7.js";import"./CartesianChart-fj_v6Uh6.js";import"./chartDataContext-lPd38dNN.js";import"./CategoricalChart-DzkvdHSc.js";import"./dataEntryStyles-tjNodgTb.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-IYs4JXcw.js";import"./useAnimationId-BQldyMj5.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CjTYsmT9.js";import"./tooltipContext-DlLkZY81.js";import"./ErrorBarContext-DmNWkscg.js";import"./activeStyles-DgrMaW3y.js";import"./SetGraphicalItem-CBqnVzfH.js";import"./getZIndexFromUnknown-blQlJLad.js";import"./useEffectiveDataKey-CAuwlNwp.js";import"./omit-BoUl_DQM.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-yqTNcmC_.js";import"./Curve-CynkUnSd.js";import"./step-BpAeqwLo.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BSNRkSeN.js";import"./Dot-BvkbyvGt.js";import"./Symbols-_bKnk4gj.js";import"./symbol-CIuUEvif.js";import"./useElementOffset-CuD3sFMN.js";import"./uniqBy-DSVEfZ6V.js";import"./iteratee-aytwivs_.js";import"./Cross-DXJRI7vn.js";import"./Sector-Bm7umvX1.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
