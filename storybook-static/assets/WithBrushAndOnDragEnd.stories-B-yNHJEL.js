import{R as t}from"./iframe-BgD0biHC.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-BettTads.js";import{B as p}from"./BarChart-ou2Hytw5.js";import{X as l}from"./XAxis-C0r0k9hP.js";import{Y as h}from"./YAxis-hRF5PdAg.js";import{B as x}from"./Brush-CSLvPMf4.js";import{B as c}from"./Bar-DEmn0pzH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DcSrI8CX.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-CSS5ud6E.js";import"./index-Bl0jPA8i.js";import"./index-DuiOVJoV.js";import"./RechartsWrapper-BW6q89nS.js";import"./axisSelectors-CtCD2lOa.js";import"./polarAxisSelectors-C7FtG6UM.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CYZ0mrBK.js";import"./index--TQx7Nd3.js";import"./index-CndEHob8.js";import"./renderedTicksSlice-19BwiKKK.js";import"./index-CY1xdi5s.js";import"./fillDefinitions-7G4N8qkT.js";import"./CartesianChart-CFqr7SE_.js";import"./chartDataContext-DU9Ud_X3.js";import"./CategoricalChart-pPElGxeP.js";import"./CartesianAxis-CwOerQ1p.js";import"./Layer-Cz3kdabl.js";import"./Text-8PCdTBA4.js";import"./ZIndexLayer-DdTBldD4.js";import"./Label-Bu1i19_C.js";import"./types-CBCzF0VQ.js";import"./getClassNameFromUnknown-vPJFmTf3.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-mkjJcSy3.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BoveW5nT.js";import"./useAnimationId-C-wiln12.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-GvSpNpQ-.js";import"./tooltipContext-ByCVBgu4.js";import"./ErrorBarContext-B1QSLP7Q.js";import"./activeStyles-ofCSQWfI.js";import"./SetGraphicalItem-5ojDuFfo.js";import"./getZIndexFromUnknown-CcOlNRpt.js";import"./useEffectiveDataKey-Caw955Ie.js";import"./omit-DUpVytpk.js";import"./isArguments-yB-y1yaH.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
