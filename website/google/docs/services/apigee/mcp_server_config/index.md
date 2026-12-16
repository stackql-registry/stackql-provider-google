--- 
title: mcp_server_config
hide_title: false
hide_table_of_contents: false
keywords:
  - mcp_server_config
  - apigee
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the mcp_server_config resource in the google apigee service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>mcp_server_config</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="mcp_server_config" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.apigee.mcp_server_config" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="organizations_get_mcp_server_config"
    values={[
        { label: 'organizations_get_mcp_server_config', value: 'organizations_get_mcp_server_config' }
    ]}
>
<TabItem value="organizations_get_mcp_server_config">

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
    <td>Identifier. Resource name in the singleton form: organizations/&#123;org&#125;/mcpServerConfig</td>
</tr>
<tr>
    <td><CopyableCode code="mcpServerConfigDataLocation" /></td>
    <td><code>string</code></td>
    <td>Output only. Cloud Storage URI to the McpServerConfigData blob in the Apigee tenant project bucket. The sidecar fetches this URI using Cloud Storage, and deserializes the. protojson blob to McpServerConfigData. Treat this as an opaque URI — its format may change. Example: gs://&#123;apigee-tp-bucket&#125;/apigee-mcp-config-&#123;org&#125;-&#123;revision_id&#125;.json</td>
</tr>
<tr>
    <td><CopyableCode code="revisionCreateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time at which this McpServerConfig revision was created. Mirrors IngressConfig.revision_create_time.</td>
</tr>
<tr>
    <td><CopyableCode code="revisionId" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. Revision ID that defines the ordering on McpServerConfig revisions. Higher values indicate more recently deployed configurations. Monotonically non-decreasing per organization. Mirrors IngressConfig.revision_id.</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. Unique ID for the McpServerConfig that will only change if the organization is deleted and recreated.</td>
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
    <td><a href="#organizations_get_mcp_server_config"><CopyableCode code="organizations_get_mcp_server_config" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td></td>
    <td>Gets the deployed MCP server configuration for an organization. McpServerConfig is an org-scoped singleton (one per organization). The returned configuration may be up to 30 seconds out of date by default.</td>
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
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="organizations_get_mcp_server_config"
    values={[
        { label: 'organizations_get_mcp_server_config', value: 'organizations_get_mcp_server_config' }
    ]}
>
<TabItem value="organizations_get_mcp_server_config">

Gets the deployed MCP server configuration for an organization. McpServerConfig is an org-scoped singleton (one per organization). The returned configuration may be up to 30 seconds out of date by default.

```sql
SELECT
name,
mcpServerConfigDataLocation,
revisionCreateTime,
revisionId,
uid
FROM google.apigee.mcp_server_config
WHERE organizations_id = '{{ organizations_id }}' -- required
;
```
</TabItem>
</Tabs>
