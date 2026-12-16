--- 
title: spans
hide_title: false
hide_table_of_contents: false
keywords:
  - spans
  - cloudtrace
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the spans resource in the google cloudtrace service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>spans</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="spans" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.cloudtrace.spans" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

`SELECT` not supported for this resource, use `SHOW METHODS` to view available operations for the resource.


## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#create_span"><CopyableCode code="create_span" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-traces_id"><code>traces_id</code></a>, <a href="#parameter-spans_id"><code>spans_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates a new span. If a span ID already exists, an additional copy of the span will be stored.</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-spans_id">
    <td><CopyableCode code="spans_id" /></td>
    <td><code>string</code></td>
    <td> (wire: spansId)</td>
</tr>
<tr id="parameter-traces_id">
    <td><CopyableCode code="traces_id" /></td>
    <td><code>string</code></td>
    <td> (wire: tracesId)</td>
</tr>
</tbody>
</table>

## `INSERT` examples

<Tabs
    defaultValue="create_span"
    values={[
        { label: 'create_span', value: 'create_span' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create_span">

Creates a new span. If a span ID already exists, an additional copy of the span will be stored.

```sql
INSERT INTO google.cloudtrace.spans (
data__attributes,
data__childSpanCount,
data__displayName,
data__endTime,
data__links,
data__name,
data__parentSpanId,
data__sameProcessAsParentSpan,
data__spanId,
data__spanKind,
data__stackTrace,
data__startTime,
data__status,
data__timeEvents,
traces_id,
spans_id,
projectsId
)
SELECT 
'{{ attributes }}',
{{ childSpanCount }},
'{{ displayName }}',
'{{ endTime }}',
'{{ links }}',
'{{ name }}',
'{{ parentSpanId }}',
{{ sameProcessAsParentSpan }},
'{{ spanId }}',
'{{ spanKind }}',
'{{ stackTrace }}',
'{{ startTime }}',
'{{ status }}',
'{{ timeEvents }}',
'{{ traces_id }}',
'{{ spans_id }}',
'{{ projectsId }}'
RETURNING
name,
attributes,
childSpanCount,
displayName,
endTime,
links,
parentSpanId,
sameProcessAsParentSpan,
spanId,
spanKind,
stackTrace,
startTime,
status,
timeEvents
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: spans
  props:
    - name: traces_id
      value: "{{ traces_id }}"
      description: Required parameter for the spans resource.
    - name: spans_id
      value: "{{ spans_id }}"
      description: Required parameter for the spans resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the spans resource.
    - name: attributes
      description: |
        Optional. A set of attributes on the span. You can have up to 32 attributes per span.
      value:
        attributeMap: "{{ attributeMap }}"
        droppedAttributesCount: {{ droppedAttributesCount }}
    - name: childSpanCount
      value: {{ childSpanCount }}
      description: |
        Optional. The number of child spans that were generated while this span was active. If set, allows implementation to detect missing child spans.
    - name: displayName
      description: |
        Required. A description of the span's operation (up to 128 bytes). Cloud Trace displays the description in the Cloud console. For example, the display name can be a qualified method name or a file name and a line number where the operation is called. A best practice is to use the same display name within an application and at the same call point. This makes it easier to correlate spans in different traces.
      value:
        truncatedByteCount: {{ truncatedByteCount }}
        value: "{{ value }}"
    - name: endTime
      value: "{{ endTime }}"
      description: |
        Required. The end time of the span. On the client side, this is the time kept by the local machine where the span execution ends. On the server side, this is the time when the server application handler stops running.
    - name: links
      description: |
        Optional. Links associated with the span. You can have up to 128 links per Span.
      value:
        droppedLinksCount: {{ droppedLinksCount }}
        link:
          - attributes:
              attributeMap: "{{ attributeMap }}"
              droppedAttributesCount: {{ droppedAttributesCount }}
            spanId: "{{ spanId }}"
            traceId: "{{ traceId }}"
            type: "{{ type }}"
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name of the span in the following format: * \`projects/[PROJECT_ID]/traces/[TRACE_ID]/spans/[SPAN_ID]\` \`[TRACE_ID]\` is a unique identifier for a trace within a project; it is a 32-character hexadecimal encoding of a 16-byte array. It should not be zero. \`[SPAN_ID]\` is a unique identifier for a span within a trace; it is a 16-character hexadecimal encoding of an 8-byte array. It should not be zero. .
    - name: parentSpanId
      value: "{{ parentSpanId }}"
      description: |
        Optional. The \`[SPAN_ID]\` of this span's parent span. If this is a root span, then this field must be empty.
    - name: sameProcessAsParentSpan
      value: {{ sameProcessAsParentSpan }}
      description: |
        Optional. Set this parameter to indicate whether this span is in the same process as its parent. If you do not set this parameter, Trace is unable to take advantage of this helpful information.
    - name: spanId
      value: "{{ spanId }}"
      description: |
        Required. The \`[SPAN_ID]\` portion of the span's resource name.
    - name: spanKind
      value: "{{ spanKind }}"
      description: |
        Optional. Distinguishes between spans generated in a particular context. For example, two spans with the same name may be distinguished using \`CLIENT\` (caller) and \`SERVER\` (callee) to identify an RPC call.
      valid_values: ['SPAN_KIND_UNSPECIFIED', 'INTERNAL', 'SERVER', 'CLIENT', 'PRODUCER', 'CONSUMER']
    - name: stackTrace
      description: |
        Optional. Stack trace captured at the start of the span.
      value:
        stackFrames:
          droppedFramesCount: {{ droppedFramesCount }}
          frame:
            - columnNumber: "{{ columnNumber }}"
              fileName:
                truncatedByteCount: {{ truncatedByteCount }}
                value: "{{ value }}"
              functionName:
                truncatedByteCount: {{ truncatedByteCount }}
                value: "{{ value }}"
              lineNumber: "{{ lineNumber }}"
              loadModule:
                buildId:
                  truncatedByteCount: {{ truncatedByteCount }}
                  value: "{{ value }}"
                module:
                  truncatedByteCount: {{ truncatedByteCount }}
                  value: "{{ value }}"
              originalFunctionName:
                truncatedByteCount: {{ truncatedByteCount }}
                value: "{{ value }}"
              sourceVersion:
                truncatedByteCount: {{ truncatedByteCount }}
                value: "{{ value }}"
        stackTraceHashId: "{{ stackTraceHashId }}"
    - name: startTime
      value: "{{ startTime }}"
      description: |
        Required. The start time of the span. On the client side, this is the time kept by the local machine where the span execution starts. On the server side, this is the time when the server's application handler starts running.
    - name: status
      description: |
        Optional. The final status for this span.
      value:
        code: {{ code }}
        details: "{{ details }}"
        message: "{{ message }}"
    - name: timeEvents
      description: |
        Optional. A set of time events. You can have up to 32 annotations and 128 message events per span.
      value:
        droppedAnnotationsCount: {{ droppedAnnotationsCount }}
        droppedMessageEventsCount: {{ droppedMessageEventsCount }}
        timeEvent:
          - annotation:
              attributes:
                attributeMap: "{{ attributeMap }}"
                droppedAttributesCount: {{ droppedAttributesCount }}
              description:
                truncatedByteCount: {{ truncatedByteCount }}
                value: "{{ value }}"
            messageEvent:
              compressedSizeBytes: "{{ compressedSizeBytes }}"
              id: "{{ id }}"
              type: "{{ type }}"
              uncompressedSizeBytes: "{{ uncompressedSizeBytes }}"
            time: "{{ time }}"
`}</CodeBlock>

</TabItem>
</Tabs>
