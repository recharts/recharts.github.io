import{R as t}from"./iframe-BO6O6sZk.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-CVcmV3-E.js";import{B as p}from"./BarChart-1hy6KzA3.js";import{X as l}from"./XAxis-Bb4eW7s4.js";import{Y as h}from"./YAxis-dglb-918.js";import{B as x}from"./Brush-C9FqBdq-.js";import{B as c}from"./Bar-B-C85OoX.js";import"./preload-helper-Dp1pzeXC.js";import"./get-cF5BDHN6.js";import"./resolveDefaultProps-BSr81uek.js";import"./throttle-a3VkGhpx.js";import"./index-on0M6y6X.js";import"./index-DifHukoB.js";import"./RechartsWrapper-zUi1ikXA.js";import"./axisSelectors-qY5koq6f.js";import"./polarAxisSelectors-5PYFKNte.js";import"./PolarUtils-CTnnDHZv.js";import"./d3-scale-2-KWhSoq.js";import"./index-B4hQ0U-h.js";import"./index-BF4EeKPN.js";import"./renderedTicksSlice-DNricqFt.js";import"./index-CllfbDv6.js";import"./fillDefinitions-ml6lPga7.js";import"./CartesianChart-fj_v6Uh6.js";import"./chartDataContext-lPd38dNN.js";import"./CategoricalChart-DzkvdHSc.js";import"./CartesianAxis--_S_iVEr.js";import"./Layer-7UHDwfK4.js";import"./Text-Cf-DbVAt.js";import"./ZIndexLayer-NdVqMjVN.js";import"./Label-DgifJ2Nm.js";import"./types-BBg4b2F_.js";import"./getClassNameFromUnknown-vPJFmTf3.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-tjNodgTb.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-IYs4JXcw.js";import"./useAnimationId-BQldyMj5.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CjTYsmT9.js";import"./tooltipContext-DlLkZY81.js";import"./ErrorBarContext-DmNWkscg.js";import"./activeStyles-DgrMaW3y.js";import"./SetGraphicalItem-CBqnVzfH.js";import"./getZIndexFromUnknown-blQlJLad.js";import"./useEffectiveDataKey-CAuwlNwp.js";import"./omit-BoUl_DQM.js";import"./isArguments-yB-y1yaH.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    const [dragIndexes, setDragIndexes] = React.useState<BrushStartEndIndex>({
      startIndex: 0,
      endIndex: dateWithValueData.length - 1
    });
    return (
      // Calc compensates for the text above the chart
      <div style={{
        width: '100%',
        height: 'calc(100% - 84px)'
      }}>
        <div>
          Start index:
          {dragIndexes.startIndex}
        </div>
        <div>
          End index:
          {dragIndexes.endIndex}
        </div>
        <ResponsiveContainer>
          <BarChart data={dateWithValueData}>
            <XAxis dataKey="value" />
            <YAxis />
            <Brush dataKey="name" height={30} onDragEnd={indexes => {
              setDragIndexes(indexes as BrushStartEndIndex);
            }} />
            <Bar dataKey="value" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,lt as __namedExportsOrder,pt as default};
