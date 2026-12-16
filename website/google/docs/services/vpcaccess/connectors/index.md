--- 
title: connectors
hide_title: false
hide_table_of_contents: false
keywords:
  - connectors
  - vpcaccess
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the connectors resource in the google vpcaccess service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>connectors</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="connectors" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.vpcaccess.connectors" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>The resource name in the format `projects/*/locations/*/connectors/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="connectedProjects" /></td>
    <td><code>array</code></td>
    <td>Output only. List of projects using the connector.</td>
</tr>
<tr>
    <td><CopyableCode code="ipCidrRange" /></td>
    <td><code>string</code></td>
    <td>Optional. The range of internal addresses that follows RFC 4632 notation. Example: `10.132.0.0/28`.</td>
</tr>
<tr>
    <td><CopyableCode code="machineType" /></td>
    <td><code>string</code></td>
    <td>Machine type of VM Instance underlying connector. Default is e2-micro</td>
</tr>
<tr>
    <td><CopyableCode code="maxInstances" /></td>
    <td><code>integer (int32)</code></td>
    <td>Maximum value of instances in autoscaling group underlying the connector.</td>
</tr>
<tr>
    <td><CopyableCode code="maxThroughput" /></td>
    <td><code>integer (int32)</code></td>
    <td>Maximum throughput of the connector in Mbps. Refers to the expected throughput when using an `e2-micro` machine type. Value must be a multiple of 100 from 300 through 1000. Must be higher than the value specified by --min-throughput. If both max-throughput and max-instances are provided, max-instances takes precedence over max-throughput. The use of `max-throughput` is discouraged in favor of `max-instances`.</td>
</tr>
<tr>
    <td><CopyableCode code="minInstances" /></td>
    <td><code>integer (int32)</code></td>
    <td>Minimum value of instances in autoscaling group underlying the connector.</td>
</tr>
<tr>
    <td><CopyableCode code="minThroughput" /></td>
    <td><code>integer (int32)</code></td>
    <td>Minimum throughput of the connector in Mbps. Refers to the expected throughput when using an `e2-micro` machine type. Value must be a multiple of 100 from 200 through 900. Must be lower than the value specified by --max-throughput. If both min-throughput and min-instances are provided, min-instances takes precedence over min-throughput. The use of `min-throughput` is discouraged in favor of `min-instances`.</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>Optional. Name of a VPC network.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of the VPC access connector. (STATE_UNSPECIFIED, READY, CREATING, DELETING, ERROR, UPDATING)</td>
</tr>
<tr>
    <td><CopyableCode code="subnet" /></td>
    <td><code>object</code></td>
    <td>Optional. The subnet in which to house the VPC Access Connector. (id: Subnet)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>The resource name in the format `projects/*/locations/*/connectors/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="connectedProjects" /></td>
    <td><code>array</code></td>
    <td>Output only. List of projects using the connector.</td>
</tr>
<tr>
    <td><CopyableCode code="ipCidrRange" /></td>
    <td><code>string</code></td>
    <td>Optional. The range of internal addresses that follows RFC 4632 notation. Example: `10.132.0.0/28`.</td>
</tr>
<tr>
    <td><CopyableCode code="machineType" /></td>
    <td><code>string</code></td>
    <td>Machine type of VM Instance underlying connector. Default is e2-micro</td>
</tr>
<tr>
    <td><CopyableCode code="maxInstances" /></td>
    <td><code>integer (int32)</code></td>
    <td>Maximum value of instances in autoscaling group underlying the connector.</td>
</tr>
<tr>
    <td><CopyableCode code="maxThroughput" /></td>
    <td><code>integer (int32)</code></td>
    <td>Maximum throughput of the connector in Mbps. Refers to the expected throughput when using an `e2-micro` machine type. Value must be a multiple of 100 from 300 through 1000. Must be higher than the value specified by --min-throughput. If both max-throughput and max-instances are provided, max-instances takes precedence over max-throughput. The use of `max-throughput` is discouraged in favor of `max-instances`.</td>
</tr>
<tr>
    <td><CopyableCode code="minInstances" /></td>
    <td><code>integer (int32)</code></td>
    <td>Minimum value of instances in autoscaling group underlying the connector.</td>
</tr>
<tr>
    <td><CopyableCode code="minThroughput" /></td>
    <td><code>integer (int32)</code></td>
    <td>Minimum throughput of the connector in Mbps. Refers to the expected throughput when using an `e2-micro` machine type. Value must be a multiple of 100 from 200 through 900. Must be lower than the value specified by --max-throughput. If both min-throughput and min-instances are provided, min-instances takes precedence over min-throughput. The use of `min-throughput` is discouraged in favor of `min-instances`.</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>Optional. Name of a VPC network.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of the VPC access connector. (STATE_UNSPECIFIED, READY, CREATING, DELETING, ERROR, UPDATING)</td>
</tr>
<tr>
    <td><CopyableCode code="subnet" /></td>
    <td><code>object</code></td>
    <td>Optional. The subnet in which to house the VPC Access Connector. (id: Subnet)</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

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
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connectors_id"><code>connectors_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a Serverless VPC Access connector. Returns NOT_FOUND if the resource does not exist.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists Serverless VPC Access connectors.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-connector_id"><code>connector_id</code></a></td>
    <td>Creates a Serverless VPC Access connector, returns an operation.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connectors_id"><code>connectors_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a Serverless VPC Access connector, returns an operation.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connectors_id"><code>connectors_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a Serverless VPC Access connector. Returns NOT_FOUND if the resource does not exist.</td>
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
<tr id="parameter-connectors_id">
    <td><CopyableCode code="connectors_id" /></td>
    <td><code>string</code></td>
    <td> (wire: connectorsId)</td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-connector_id">
    <td><CopyableCode code="connector_id" /></td>
    <td><code>string</code></td>
    <td> (wire: connectorId)</td>
</tr>
<tr id="parameter-page_size">
    <td><CopyableCode code="page_size" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: pageSize)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Gets a Serverless VPC Access connector. Returns NOT_FOUND if the resource does not exist.

```sql
SELECT
name,
connectedProjects,
ipCidrRange,
machineType,
maxInstances,
maxThroughput,
minInstances,
minThroughput,
network,
state,
subnet
FROM google.vpcaccess.connectors
WHERE locations_id = '{{ locations_id }}' -- required
AND connectors_id = '{{ connectors_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists Serverless VPC Access connectors.

```sql
SELECT
name,
connectedProjects,
ipCidrRange,
machineType,
maxInstances,
maxThroughput,
minInstances,
minThroughput,
network,
state,
subnet
FROM google.vpcaccess.connectors
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates a Serverless VPC Access connector, returns an operation.

```sql
INSERT INTO google.vpcaccess.connectors (
data__ipCidrRange,
data__machineType,
data__maxInstances,
data__maxThroughput,
data__minInstances,
data__minThroughput,
data__name,
data__network,
data__subnet,
locations_id,
projectsId,
connector_id
)
SELECT 
'{{ ipCidrRange }}',
'{{ machineType }}',
{{ maxInstances }},
{{ maxThroughput }},
{{ minInstances }},
{{ minThroughput }},
'{{ name }}',
'{{ network }}',
'{{ subnet }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ connector_id }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: connectors
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the connectors resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the connectors resource.
    - name: ipCidrRange
      value: "{{ ipCidrRange }}"
      description: |
        Optional. The range of internal addresses that follows RFC 4632 notation. Example: \`10.132.0.0/28\`.
    - name: machineType
      value: "{{ machineType }}"
      description: |
        Machine type of VM Instance underlying connector. Default is e2-micro
    - name: maxInstances
      value: {{ maxInstances }}
      description: |
        Maximum value of instances in autoscaling group underlying the connector.
    - name: maxThroughput
      value: {{ maxThroughput }}
      description: |
        Maximum throughput of the connector in Mbps. Refers to the expected throughput when using an \`e2-micro\` machine type. Value must be a multiple of 100 from 300 through 1000. Must be higher than the value specified by --min-throughput. If both max-throughput and max-instances are provided, max-instances takes precedence over max-throughput. The use of \`max-throughput\` is discouraged in favor of \`max-instances\`.
    - name: minInstances
      value: {{ minInstances }}
      description: |
        Minimum value of instances in autoscaling group underlying the connector.
    - name: minThroughput
      value: {{ minThroughput }}
      description: |
        Minimum throughput of the connector in Mbps. Refers to the expected throughput when using an \`e2-micro\` machine type. Value must be a multiple of 100 from 200 through 900. Must be lower than the value specified by --max-throughput. If both min-throughput and min-instances are provided, min-instances takes precedence over min-throughput. The use of \`min-throughput\` is discouraged in favor of \`min-instances\`.
    - name: name
      value: "{{ name }}"
      description: |
        The resource name in the format \`projects/*/locations/*/connectors/*\`.
    - name: network
      value: "{{ network }}"
      description: |
        Optional. Name of a VPC network.
    - name: subnet
      description: |
        Optional. The subnet in which to house the VPC Access Connector.
      value:
        name: "{{ name }}"
        projectId: "{{ projectId }}"
    - name: connector_id
      value: "{{ connector_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="patch"
    values={[
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="patch">

Updates a Serverless VPC Access connector, returns an operation.

```sql
UPDATE google.vpcaccess.connectors
SET 
data__ipCidrRange = '{{ ipCidrRange }}',
data__machineType = '{{ machineType }}',
data__maxInstances = {{ maxInstances }},
data__maxThroughput = {{ maxThroughput }},
data__minInstances = {{ minInstances }},
data__minThroughput = {{ minThroughput }},
data__name = '{{ name }}',
data__network = '{{ network }}',
data__subnet = '{{ subnet }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND connectors_id = '{{ connectors_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
done,
error,
metadata,
response;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

Deletes a Serverless VPC Access connector. Returns NOT_FOUND if the resource does not exist.

```sql
DELETE FROM google.vpcaccess.connectors
WHERE locations_id = '{{ locations_id }}' --required
AND connectors_id = '{{ connectors_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
